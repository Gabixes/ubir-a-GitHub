# Platino VPN (fase 1)

VPN de escritorio para Windows basada en **WireGuard**, con un servidor **gratis** en Oracle Cloud.

```
platino-vpn/
├── server/install.sh     ← instala todo en el servidor con un comando
├── server/api/main.py    ← API que da de alta tus PCs (FastAPI)
└── app/                  ← app de Windows (Tauri + React) → instalador .exe
```

**Cómo funciona:** la app crea sus propias claves en tu PC, manda solo la clave *pública* al servidor y recibe su configuración. La clave privada nunca sale de tu PC. El servidor no guarda registros de navegación.

---

## Paso 1. Crear el servidor gratis en Oracle Cloud

1. Entrá a <https://www.oracle.com/cloud/free/> y creá una cuenta. Te piden tarjeta solo para verificar; el plan **Always Free** no cobra.
2. En el panel, andá a **Menú ☰ → Compute → Instances → Create instance**.
3. **Image:** tocá *Change image* → **Canonical Ubuntu 24.04**.
4. **Shape:** tocá *Change shape* y elegí una con la etiqueta *Always Free-eligible*:
   - **Ampere (ARM) VM.Standard.A1.Flex** con 1 OCPU y 6 GB (recomendado, más potente), o
   - **AMD VM.Standard.E2.1.Micro** (si no hay ARM disponible).
5. **Add SSH keys:** dejá *Generate a key pair for me* y tocá **Save private key**. Guardá el archivo (por ejemplo en `C:\Users\TU_USUARIO\platino.key`).
6. Tocá **Create**. Cuando diga *Running*, copiá la **Public IP address**.

> Si dice "Out of capacity", probá otra *Availability domain* o la shape AMD.

## Paso 2. Abrir el puerto UDP en Oracle (Security List)

Oracle bloquea todo por defecto. Hay que abrir 3 puertos:

1. En la página de tu instancia, tocá el enlace de la **Subnet** (sección *Primary VNIC*).
2. Entrá a **Security Lists → Default Security List → Add Ingress Rules**.
3. Agregá estas reglas (Source CIDR siempre `0.0.0.0/0`):

| IP Protocol | Destination Port | Para qué |
|---|---|---|
| UDP | `51820` | el túnel VPN |
| TCP | `443` | la API con HTTPS |
| TCP | `80` | para obtener el certificado HTTPS |

4. Tocá **Add Ingress Rules**.

El firewall *dentro* de Ubuntu (iptables) también bloquea todo. **El script del paso 3 lo abre solo**, no tenés que hacer nada. (Por si querés saberlo, hace esto: `iptables -I INPUT 1 -p udp --dport 51820 -j ACCEPT` y lo guarda con `netfilter-persistent save`.)

## Paso 3. Instalar Platino en el servidor (un solo comando)

1. En Windows abrí **PowerShell** y conectate al servidor (cambiá la ruta y la IP):
   ```powershell
   ssh -i C:\Users\TU_USUARIO\platino.key ubuntu@TU_IP_PUBLICA
   ```
   La primera vez escribí `yes` y Enter.
   > Si dice "UNPROTECTED PRIVATE KEY FILE": clic derecho en el archivo `.key` → Propiedades → Seguridad → Opciones avanzadas → deshabilitá la herencia y dejá solo tu usuario.
2. Ya dentro del servidor, pegá esto (cambiá `AR` y la ciudad por donde esté tu servidor, por ejemplo `BR` y `Sao Paulo`):
   ```bash
   curl -fsSL https://raw.githubusercontent.com/Gabixes/ubir-a-GitHub/main/platino-vpn/server/install.sh | sudo bash -s -- --country BR --city "Sao Paulo"
   ```
3. Al final vas a ver algo así. **Copiá los dos datos**:
   ```
   ✔ Platino VPN listo
     Dirección del servidor : https://150-230-1-2.sslip.io
     Código de acceso       : Xk3...
   ```
   El código es secreto: con él cualquiera puede sumar dispositivos a tu VPN. Para verlo otra vez: `sudo cat /opt/platino/token`.

> La dirección `sslip.io` es un dominio gratis que apunta a tu IP. Gracias a eso el servidor tiene HTTPS real (Let's Encrypt) sin comprar dominio.

## Paso 4. Conseguir el instalador .exe

**Opción fácil (sin instalar nada):** GitHub compila el .exe por vos.
1. En el repo, andá a la pestaña **Actions → Platino VPN - instalador Windows**.
2. Abrí la última ejecución con ✅ y bajá **PlatinoVPN-instalador** (abajo de todo, en *Artifacts*).
3. Descomprimí el .zip: adentro está `Platino VPN_0.1.0_x64-setup.exe`.
(Si no hay ninguna ejecución, tocá **Run workflow**.)

**Opción manual (compilar en tu PC):**
1. Instalá [Node.js LTS](https://nodejs.org), [Rust](https://rustup.rs) y [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) marcando *Desarrollo para el escritorio con C++*.
2. En PowerShell:
   ```powershell
   cd ubir-a-GitHub\platino-vpn\app
   npm install
   npx tauri build
   ```
3. El instalador queda en `app\src-tauri\target\release\bundle\nsis\`.

## Paso 5. Usar la app

1. Instalá **WireGuard para Windows** (gratis, es el motor del túnel): <https://www.wireguard.com/install/>.
2. Instalá y abrí **Platino VPN** (pide permiso de administrador: lo necesita para crear el túnel).
3. Tocá **Ajustes**, pegá la *Dirección del servidor* y el *Código de acceso*, poné un nombre para tu PC y tocá **Guardar y registrar**.
4. Tocá el botón grande **Conectar**. Vas a ver tu nueva IP, el tiempo conectado y la velocidad.

## Paso 6. Probar que no haya fugas

Con la VPN conectada:
1. Entrá a <https://ipleak.net>: la IP tiene que ser la de tu servidor de Oracle, **no** la de tu casa.
2. Entrá a <https://www.dnsleaktest.com> → **Extended test**: solo tienen que aparecer servidores de **Cloudflare**, nunca los de tu proveedor de internet.
3. En <https://test-ipv6.com> no debe aparecer tu IPv6 de casa.

¿Por qué no hay fugas? La configuración manda **todo** el tráfico (IPv4 `0.0.0.0/0` e IPv6 `::/0`) por el túnel. En ese modo WireGuard para Windows bloquea el tráfico y el DNS que intenten salir por fuera del túnel mientras está conectado.

## Problemas comunes

| Síntoma | Solución |
|---|---|
| "No se pudo conectar con el servidor" | Revisá que abriste TCP 443 y 80 en la Security List. En el servidor: `sudo systemctl status caddy platino-api`. |
| Conecta pero no navega | Revisá la regla UDP 51820 en Oracle. En el servidor: `sudo wg show` (tiene que aparecer *latest handshake*). |
| "No se encontró WireGuard" | Instalá WireGuard para Windows (paso 5.1). |
| Código de acceso incorrecto | `sudo cat /opt/platino/token` en el servidor. |

Comandos útiles en el servidor: `sudo wg show` (conexiones), `sudo cat /opt/platino/clients.json` (PCs registradas).

## Lo que viene (fase 2+)

Varios países con ping y "servidor más rápido", kill switch propio y reconexión automática, split tunneling, inicio con Windows e ícono en la bandeja, cuentas y pagos (Stripe / Mercado Pago), firma del instalador. Ver `PROGRESO.md`.
