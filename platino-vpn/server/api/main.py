"""Platino VPN - API de alta de clientes.

No guarda registros de navegación: solo nombre del dispositivo, su clave pública y su IP interna.
La clave privada del cliente se genera en la PC del usuario y nunca llega al servidor.
"""
import base64, binascii, json, os, re, secrets, subprocess, threading
from pathlib import Path
from fastapi import Depends, FastAPI, Header, HTTPException
from pydantic import BaseModel

TOKEN = os.environ["PLATINO_TOKEN"]
ENDPOINT = os.environ["PLATINO_ENDPOINT"]
COUNTRY = os.environ.get("PLATINO_COUNTRY", "US")
CITY = os.environ.get("PLATINO_CITY", "")
NET4 = os.environ.get("PLATINO_NET4", "10.66.0")
NET6 = os.environ.get("PLATINO_NET6", "fd66:66:66")
IPV6 = os.environ.get("PLATINO_IPV6", "0") == "1"
WG_DIR = Path(os.environ.get("PLATINO_WG_DIR", "/etc/wireguard"))
DB = Path(os.environ.get("PLATINO_DB", "/opt/platino/clients.json"))
DRY = os.environ.get("PLATINO_DRY_RUN") == "1"  # para pruebas sin WireGuard
DNS = "1.1.1.1, 1.0.0.1, 2606:4700:4700::1111"
lock = threading.Lock()
app = FastAPI(title="Platino VPN API", docs_url=None, redoc_url=None)


def wg(*args: str) -> str:
    if DRY:
        return "DRYRUNSERVERPUBKEY0000000000000000000000000="
    return subprocess.run(["wg", *args], check=True, capture_output=True, text=True).stdout.strip()


def load() -> dict:
    return json.loads(DB.read_text()) if DB.exists() else {}


def save(db: dict) -> None:
    DB.parent.mkdir(parents=True, exist_ok=True)
    DB.write_text(json.dumps(db, indent=1))
    peers = "".join(
        f"[Peer]\n# {n}\nPublicKey = {c['pub']}\nAllowedIPs = {NET4}.{c['n']}/32, {NET6}::{c['n']:x}/128\n\n"
        for n, c in db.items()
    )
    if not DRY:
        (WG_DIR / "peers.conf").write_text(peers)


def auth(authorization: str = Header("")) -> None:
    if not secrets.compare_digest(authorization, f"Bearer {TOKEN}"):
        raise HTTPException(401, "Código de acceso incorrecto")


class NewClient(BaseModel):
    name: str
    public_key: str


@app.get("/health")
def health():
    return {"ok": True}


@app.get("/info")
def info():
    return {"country": COUNTRY, "city": CITY, "clients": len(load()), "load": min(100, len(load()) * 100 // 250)}


@app.post("/clients", dependencies=[Depends(auth)])
def add_client(c: NewClient):
    if not re.fullmatch(r"[A-Za-z0-9_-]{1,32}", c.name):
        raise HTTPException(400, "Nombre inválido (letras, números, - o _)")
    try:
        if len(base64.b64decode(c.public_key, validate=True)) != 32:
            raise ValueError
    except (binascii.Error, ValueError):
        raise HTTPException(400, "Clave pública inválida")
    with lock:
        db = load()
        old = db.get(c.name)
        used = {x["n"] for x in db.values()}
        n = old["n"] if old else next((i for i in range(2, 255) if i not in used), None)
        if n is None:
            raise HTTPException(507, "Servidor lleno")
        if old and old["pub"] != c.public_key:
            wg("set", "wg0", "peer", old["pub"], "remove")
        db[c.name] = {"pub": c.public_key, "n": n}
        save(db)
        wg("set", "wg0", "peer", c.public_key, "allowed-ips", f"{NET4}.{n}/32,{NET6}::{n:x}/128")
    address = f"{NET4}.{n}/32, {NET6}::{n:x}/128"
    return {
        "address": address,
        "dns": DNS,
        "server_public_key": wg("show", "wg0", "public-key"),
        "endpoint": ENDPOINT,
        "country": COUNTRY,
        "city": CITY,
        # La app reemplaza {PRIVATE_KEY} con la clave que generó en la PC.
        "config": (
            f"[Interface]\nPrivateKey = {{PRIVATE_KEY}}\nAddress = {address}\nDNS = {DNS}\n\n"
            f"[Peer]\nPublicKey = {wg('show', 'wg0', 'public-key')}\nAllowedIPs = 0.0.0.0/0, ::/0\n"
            f"Endpoint = {ENDPOINT}\nPersistentKeepalive = 25\n"
        ),
    }


@app.delete("/clients/{name}", dependencies=[Depends(auth)])
def remove_client(name: str):
    with lock:
        db = load()
        c = db.pop(name, None)
        if not c:
            raise HTTPException(404, "No existe")
        save(db)
        wg("set", "wg0", "peer", c["pub"], "remove")
    return {"ok": True}
