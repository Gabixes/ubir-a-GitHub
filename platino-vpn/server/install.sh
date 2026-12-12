#!/usr/bin/env bash
# Platino VPN - instalador del servidor (Ubuntu 24.04, ARM o AMD, probado para Oracle Cloud Always Free)
# Uso:  curl -fsSL <url-de-este-archivo> | sudo bash -s -- --country AR --city "Buenos Aires"
set -euo pipefail

COUNTRY="${COUNTRY:-US}"; CITY="${CITY:-}"; WG_PORT="${WG_PORT:-51820}"
while [[ $# -gt 0 ]]; do
  case "$1" in
    --country) COUNTRY="$2"; shift 2;;
    --city)    CITY="$2"; shift 2;;
    --port)    WG_PORT="$2"; shift 2;;
    *) echo "Opción desconocida: $1"; exit 1;;
  esac
done

[[ $EUID -eq 0 ]] || { echo "Ejecutalo con sudo."; exit 1; }
REPO_RAW="${REPO_RAW:-https://raw.githubusercontent.com/Gabixes/ubir-a-GitHub/main/platino-vpn/server}"
DIR=/opt/platino; WG=/etc/wireguard; NET4=10.66.0; NET6=fd66:66:66
say(){ echo -e "\n\033[1;37m▸ $*\033[0m"; }

say "Instalando paquetes"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq wireguard wireguard-tools iptables iptables-persistent qrencode python3-venv curl caddy >/dev/null

say "Activando reenvío IPv4/IPv6"
cat > /etc/sysctl.d/99-platino.conf <<SYS
net.ipv4.ip_forward=1
net.ipv6.conf.all.forwarding=1
SYS
sysctl -q --system

PUB_IF=$(ip -4 route get 1.1.1.1 | awk '{for(i=1;i<=NF;i++) if($i=="dev") print $(i+1)}')
PUB_IP=$(curl -4 -fsS https://api.ipify.org)
HAS_V6=$(ip -6 route show default | grep -q . && echo 1 || echo 0)

say "Creando claves y wg0 (interfaz $PUB_IF, IP pública $PUB_IP)"
mkdir -p "$WG" && chmod 700 "$WG"
[[ -f $WG/server.key ]] || { umask 077; wg genkey > $WG/server.key; wg pubkey < $WG/server.key > $WG/server.pub; }
cat > $WG/wg0.conf <<CONF
[Interface]
Address = $NET4.1/24, $NET6::1/64
ListenPort = $WG_PORT
PrivateKey = $(cat $WG/server.key)
PostUp = iptables -I FORWARD 1 -i wg0 -j ACCEPT; iptables -I FORWARD 1 -o wg0 -m state --state RELATED,ESTABLISHED -j ACCEPT; iptables -t nat -A POSTROUTING -s $NET4.0/24 -o $PUB_IF -j MASQUERADE
PostDown = iptables -D FORWARD -i wg0 -j ACCEPT; iptables -D FORWARD -o wg0 -m state --state RELATED,ESTABLISHED -j ACCEPT; iptables -t nat -D POSTROUTING -s $NET4.0/24 -o $PUB_IF -j MASQUERADE
PostUp = touch $WG/peers.conf; wg addconf wg0 $WG/peers.conf
CONF
if [[ $HAS_V6 == 1 ]]; then
  cat >> $WG/wg0.conf <<CONF
PostUp = ip6tables -I FORWARD 1 -i wg0 -j ACCEPT; ip6tables -I FORWARD 1 -o wg0 -m state --state RELATED,ESTABLISHED -j ACCEPT; ip6tables -t nat -A POSTROUTING -s $NET6::/64 -o $PUB_IF -j MASQUERADE
PostDown = ip6tables -D FORWARD -i wg0 -j ACCEPT; ip6tables -D FORWARD -o wg0 -m state --state RELATED,ESTABLISHED -j ACCEPT; ip6tables -t nat -D POSTROUTING -s $NET6::/64 -o $PUB_IF -j MASQUERADE
CONF
fi
chmod 600 $WG/wg0.conf

say "Abriendo puertos en el firewall del sistema (Oracle trae una regla REJECT por defecto)"
open_port(){ iptables -C INPUT -p "$1" --dport "$2" -j ACCEPT 2>/dev/null || iptables -I INPUT 1 -p "$1" --dport "$2" -j ACCEPT; }
open_port udp "$WG_PORT"; open_port tcp 80; open_port tcp 443
netfilter-persistent save >/dev/null

say "Levantando WireGuard"
systemctl enable --now wg-quick@wg0 >/dev/null
systemctl restart wg-quick@wg0

say "Instalando la API de Platino"
mkdir -p $DIR
curl -fsSL "$REPO_RAW/api/main.py" -o $DIR/main.py
curl -fsSL "$REPO_RAW/api/requirements.txt" -o $DIR/requirements.txt
python3 -m venv $DIR/venv
$DIR/venv/bin/pip install -q -r $DIR/requirements.txt
[[ -f $DIR/token ]] || { umask 077; head -c 24 /dev/urandom | base64 | tr -d '/+=' > $DIR/token; }
DOMAIN="${PUB_IP//./-}.sslip.io"
cat > $DIR/server.env <<ENV
PLATINO_TOKEN=$(cat $DIR/token)
PLATINO_ENDPOINT=$PUB_IP:$WG_PORT
PLATINO_COUNTRY=$COUNTRY
PLATINO_CITY=$CITY
PLATINO_NET4=$NET4
PLATINO_NET6=$NET6
PLATINO_IPV6=$HAS_V6
ENV
chmod 600 $DIR/server.env
cat > /etc/systemd/system/platino-api.service <<SVC
[Unit]
Description=Platino VPN API
After=network-online.target wg-quick@wg0.service
[Service]
EnvironmentFile=$DIR/server.env
WorkingDirectory=$DIR
ExecStart=$DIR/venv/bin/uvicorn main:app --host 127.0.0.1 --port 8000 --no-access-log
Restart=always
[Install]
WantedBy=multi-user.target
SVC
systemctl daemon-reload
systemctl enable --now platino-api >/dev/null
systemctl restart platino-api

say "HTTPS automático con Caddy en https://$DOMAIN"
cat > /etc/caddy/Caddyfile <<CADDY
$DOMAIN {
    reverse_proxy 127.0.0.1:8000
    log {
        output discard
    }
}
CADDY
systemctl restart caddy

echo -e "\n\033[1;37m✔ Platino VPN listo\033[0m"
echo    "  Dirección del servidor : https://$DOMAIN"
echo    "  Código de acceso       : $(cat $DIR/token)"
echo    "  Pegá esos dos datos en la app de Windows (Ajustes)."
echo    "  Para ver el código otra vez:  sudo cat $DIR/token"
