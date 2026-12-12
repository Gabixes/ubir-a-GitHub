import { useEffect, useRef, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { t, Lang } from "./i18n";

type Settings = { server: string; token: string; device: string; country: string; city: string };
type Status = { connected: boolean; rx: number; tx: number };

const fmtSpeed = (bps: number) =>
  bps > 1e6 ? `${(bps / 1e6).toFixed(1)} MB/s` : `${Math.round(bps / 1e3)} KB/s`;
const fmtTime = (s: number) =>
  [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, "0")).join(":");

export default function App() {
  const [lang, setLang] = useState<Lang>((localStorage.getItem("lang") as Lang) || "es");
  const L = t[lang];
  const [view, setView] = useState<"home" | "settings">("home");
  const [cfg, setCfg] = useState<Settings>({ server: "", token: "", device: "mi-pc", country: "", city: "" });
  const [st, setSt] = useState<Status>({ connected: false, rx: 0, tx: 0 });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [ip, setIp] = useState("—");
  const [ping, setPing] = useState<number | null>(null);
  const [since, setSince] = useState<number | null>(null);
  const [speed, setSpeed] = useState({ down: 0, up: 0 });
  const last = useRef<Status | null>(null);
  const [, tick] = useState(0);

  useEffect(() => {
    invoke<Settings>("get_settings").then((s) => s.server && setCfg(s));
    invoke<string>("public_ip").then(setIp).catch(() => {});
  }, []);
  useEffect(() => localStorage.setItem("lang", lang), [lang]);

  // Estado del túnel y velocidad, una vez por segundo.
  useEffect(() => {
    const id = setInterval(async () => {
      const s = await invoke<Status>("status");
      if (s.connected && last.current?.connected) {
        setSpeed({ down: Math.max(0, s.rx - last.current.rx), up: Math.max(0, s.tx - last.current.tx) });
      } else setSpeed({ down: 0, up: 0 });
      if (s.connected !== last.current?.connected) {
        setSince(s.connected ? Date.now() : null);
        setTimeout(() => invoke<string>("public_ip").then(setIp).catch(() => setIp("—")), 1500);
      }
      last.current = s;
      setSt(s);
      tick((n) => n + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Ping en vivo cada 5 segundos.
  useEffect(() => {
    if (!cfg.server) return;
    const run = () => invoke<number>("ping", { server: cfg.server }).then(setPing).catch(() => setPing(null));
    run();
    const id = setInterval(run, 5000);
    return () => clearInterval(id);
  }, [cfg.server]);

  const toggle = async () => {
    if (!cfg.server) return setView("settings");
    setBusy(true); setMsg("");
    try { await invoke(st.connected ? "disconnect" : "connect"); }
    catch (e) { setMsg(String(e)); }
    setBusy(false);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setMsg("");
    try {
      setCfg(await invoke<Settings>("register", { server: cfg.server, token: cfg.token, device: cfg.device }));
      setMsg(L.saved); setView("home");
    } catch (err) { setMsg(String(err)); }
    setBusy(false);
  };

  const countryName = cfg.country
    ? new Intl.DisplayNames([lang], { type: "region" }).of(cfg.country) ?? cfg.country : "";
  const elapsed = since ? Math.floor((Date.now() - since) / 1000) : 0;

  return (
    <main className={st.connected ? "app on" : "app"}>
      <header className="top">
        <span className="brand">PLATINO<b>VPN</b></span>
        <div className="top-actions">
          <button className="ghost" onClick={() => setLang(lang === "es" ? "en" : "es")}>{lang.toUpperCase()}</button>
          <button className="ghost" onClick={() => setView(view === "home" ? "settings" : "home")}>
            {view === "home" ? L.settings : L.back}
          </button>
        </div>
      </header>

      {view === "home" ? (
        <>
          <section className="hero">
            <button className="power" onClick={toggle} disabled={busy} aria-pressed={st.connected}>
              <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 3v8" /><path d="M6.3 6.3a8 8 0 1 0 11.4 0" />
              </svg>
              <span>{busy ? L.connecting : st.connected ? L.disconnect : L.connect}</span>
            </button>
            <p className="state">{st.connected ? L.on : L.off}</p>
            <p className="timer">{fmtTime(elapsed)}</p>
          </section>

          <section className="card location" onClick={() => setView("settings")}>
            {cfg.server ? (
              <>
                <span className="cc">{cfg.country || "--"}</span>
                <div className="grow">
                  <small>{L.location}</small>
                  <strong>{countryName}{cfg.city ? ` · ${cfg.city}` : ""}</strong>
                </div>
                <span className="ping">{ping != null ? `${ping} ms` : "—"}</span>
              </>
            ) : (
              <strong>{L.noServer}</strong>
            )}
          </section>

          <section className="stats">
            <div className="card"><small>{L.ip}</small><strong className="mono">{ip}</strong></div>
            <div className="card"><small>{L.down}</small><strong>{fmtSpeed(speed.down)}</strong></div>
            <div className="card"><small>{L.up}</small><strong>{fmtSpeed(speed.up)}</strong></div>
          </section>
        </>
      ) : (
        <form className="settings" onSubmit={save}>
          <label>{L.server}
            <input value={cfg.server} onChange={(e) => setCfg({ ...cfg, server: e.target.value })}
              placeholder="https://150-230-1-2.sslip.io" required />
          </label>
          <label>{L.token}
            <input value={cfg.token} onChange={(e) => setCfg({ ...cfg, token: e.target.value })} type="password" required />
          </label>
          <label>{L.device}
            <input value={cfg.device} onChange={(e) => setCfg({ ...cfg, device: e.target.value })}
              pattern="[A-Za-z0-9_\-]{1,32}" required />
          </label>
          <button className="primary" disabled={busy}>{busy ? "…" : L.save}</button>
        </form>
      )}

      {msg && <p className="msg">{msg}</p>}
    </main>
  );
}
