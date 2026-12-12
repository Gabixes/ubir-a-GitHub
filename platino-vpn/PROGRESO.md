# PROGRESO – Platino VPN

**Qué es:** VPN para Windows basada en WireGuard, vendible por suscripción (5–20 USD/mes).
Estilo: blanco neón sobre casi-negro (#0e0f12), bordes grises (#3a3d45), radio 12 px.

## Versión actual: 0.1.0 (fase 1)
- `server/install.sh`: WireGuard + NAT IPv4/IPv6 + iptables (abre puertos pese al REJECT de Oracle) + API + Caddy HTTPS con `IP.sslip.io`. Sin logs (Caddy descarta, uvicorn sin access log).
- `server/api/main.py`: FastAPI. `GET /health`, `GET /info` (país, ciudad, carga), `POST /clients` y `DELETE /clients/{name}` con `Authorization: Bearer <token>`. Peers en `/etc/wireguard/peers.conf` (se cargan con `PostUp = wg addconf`).
- `app/`: Tauri 2 + React. Rust genera claves x25519 en la PC, registra la pública, escribe `platino.conf` en AppData y usa `wireguard.exe /installtunnelservice`. Pide admin (manifest). Pantalla: botón héroe, país + ping, IP, tiempo, bajada/subida. ES/EN.
- CI: `.github/workflows/platino-vpn-windows.yml` compila el instalador NSIS en Windows.

## Cómo compilar y probar
- API (sin WireGuard): `PLATINO_TOKEN=t PLATINO_ENDPOINT=1.2.3.4:51820 PLATINO_DRY_RUN=1 PLATINO_DB=/tmp/c.json uvicorn main:app`
- App: `cd app && npm install && npx tauri build` (en Windows) o descargar el artefacto de Actions.

## Falta probar
- Instalación real en Oracle (ARM y AMD) y prueba de fugas en Windows.

## Próximos pasos (fase 2)
1. Varios países: lista con `/info` de cada servidor, ping en vivo, botón "más rápido".
2. Kill switch propio + reconexión automática; split tunneling (excluir apps).
3. Inicio con Windows + ícono en bandeja (plugins tray/autostart de Tauri).
4. Cuentas (email) + planes gratis/pago (Stripe o Mercado Pago) + panel web. Reemplazar el token único por tokens por usuario.
5. Incluir WireGuard dentro del instalador y firmar el .exe.
