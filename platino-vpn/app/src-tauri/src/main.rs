#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
//! Platino VPN: registra la PC en el servidor y maneja el túnel con WireGuard para Windows.

use base64::{engine::general_purpose::STANDARD as B64, Engine};
use serde::{Deserialize, Serialize};
use std::{fs, path::PathBuf, process::Command, time::Instant};
use tauri::{AppHandle, Manager};

const TUNNEL: &str = "platino";
const WG_DIR: &str = r"C:\Program Files\WireGuard";

#[derive(Serialize, Deserialize, Default, Clone)]
struct Settings {
    server: String,
    token: String,
    device: String,
    private_key: String,
    country: String,
    city: String,
}

#[derive(Serialize)]
struct Status {
    connected: bool,
    rx: u64,
    tx: u64,
}

fn data_dir(app: &AppHandle) -> Result<PathBuf, String> {
    let d = app.path().app_data_dir().map_err(|e| e.to_string())?;
    fs::create_dir_all(&d).map_err(|e| e.to_string())?;
    Ok(d)
}

fn conf_path(app: &AppHandle) -> Result<PathBuf, String> {
    Ok(data_dir(app)?.join(format!("{TUNNEL}.conf")))
}

fn read_settings(app: &AppHandle) -> Settings {
    data_dir(app)
        .ok()
        .and_then(|d| fs::read_to_string(d.join("settings.json")).ok())
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or_default()
}

fn run(exe: &str, args: &[&str]) -> Result<String, String> {
    let mut cmd = Command::new(PathBuf::from(WG_DIR).join(exe));
    cmd.args(args);
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        cmd.creation_flags(0x0800_0000); // CREATE_NO_WINDOW
    }
    let out = cmd.output().map_err(|_| "No se encontró WireGuard. Instalalo desde wireguard.com/install".to_string())?;
    if out.status.success() {
        Ok(String::from_utf8_lossy(&out.stdout).into_owned())
    } else {
        Err(String::from_utf8_lossy(&out.stderr).trim().to_string())
    }
}

fn base_url(server: &str) -> String {
    let s = server.trim().trim_end_matches('/');
    if s.starts_with("http") { s.to_string() } else { format!("https://{s}") }
}

#[tauri::command]
fn get_settings(app: AppHandle) -> Settings {
    let mut s = read_settings(&app);
    s.private_key.clear(); // la clave privada nunca sale de Rust
    s
}

#[derive(Deserialize)]
struct Reg {
    config: String,
    country: String,
    city: String,
}

/// Genera las claves en la PC, manda solo la pública al servidor y guarda el .conf.
#[tauri::command]
async fn register(app: AppHandle, server: String, token: String, device: String) -> Result<Settings, String> {
    let mut s = read_settings(&app);
    if s.private_key.is_empty() || s.server != server {
        let secret = x25519_dalek::StaticSecret::random_from_rng(rand_core::OsRng);
        s.private_key = B64.encode(secret.to_bytes());
    }
    let bytes: [u8; 32] = B64.decode(&s.private_key).map_err(|e| e.to_string())?.try_into().map_err(|_| "clave inválida")?;
    let public = B64.encode(x25519_dalek::PublicKey::from(&x25519_dalek::StaticSecret::from(bytes)).as_bytes());
    let res = reqwest::Client::new()
        .post(format!("{}/clients", base_url(&server)))
        .bearer_auth(token.trim())
        .json(&serde_json::json!({ "name": device, "public_key": public }))
        .send()
        .await
        .map_err(|_| "No se pudo conectar con el servidor. Revisá la dirección.".to_string())?;
    if !res.status().is_success() {
        let msg = res.json::<serde_json::Value>().await.ok().and_then(|v| v["detail"].as_str().map(String::from));
        return Err(msg.unwrap_or_else(|| "El servidor rechazó el registro".into()));
    }
    let reg: Reg = res.json().await.map_err(|e| e.to_string())?;
    fs::write(conf_path(&app)?, reg.config.replace("{PRIVATE_KEY}", &s.private_key)).map_err(|e| e.to_string())?;
    s = Settings { server, token, device, country: reg.country, city: reg.city, ..s };
    fs::write(data_dir(&app)?.join("settings.json"), serde_json::to_string(&s).unwrap()).map_err(|e| e.to_string())?;
    s.private_key.clear();
    Ok(s)
}

#[tauri::command]
fn connect(app: AppHandle) -> Result<(), String> {
    let p = conf_path(&app)?;
    if !p.exists() {
        return Err("Primero configurá tu servidor en Ajustes".into());
    }
    let _ = run("wireguard.exe", &["/uninstalltunnelservice", TUNNEL]);
    run("wireguard.exe", &["/installtunnelservice", &p.to_string_lossy()]).map(|_| ())
}

#[tauri::command]
fn disconnect() -> Result<(), String> {
    run("wireguard.exe", &["/uninstalltunnelservice", TUNNEL]).map(|_| ())
}

#[tauri::command]
fn status() -> Status {
    match run("wg.exe", &["show", TUNNEL, "transfer"]) {
        Ok(out) => {
            let (mut rx, mut tx) = (0, 0);
            for l in out.lines() {
                let f: Vec<&str> = l.split_whitespace().collect();
                if f.len() == 3 {
                    rx += f[1].parse::<u64>().unwrap_or(0);
                    tx += f[2].parse::<u64>().unwrap_or(0);
                }
            }
            Status { connected: true, rx, tx }
        }
        Err(_) => Status { connected: false, rx: 0, tx: 0 },
    }
}

#[tauri::command]
async fn public_ip() -> Result<String, String> {
    let c = reqwest::Client::builder().timeout(std::time::Duration::from_secs(6)).build().map_err(|e| e.to_string())?;
    let r = c.get("https://api64.ipify.org").send().await.map_err(|_| "sin conexión".to_string())?;
    r.text().await.map_err(|e| e.to_string())
}

/// Ping en milisegundos al servidor (tiempo de respuesta HTTPS de /health).
#[tauri::command]
async fn ping(server: String) -> Result<u128, String> {
    let c = reqwest::Client::builder().timeout(std::time::Duration::from_secs(5)).build().map_err(|e| e.to_string())?;
    let url = format!("{}/health", base_url(&server));
    let _ = c.get(&url).send().await; // calienta TLS
    let t = Instant::now();
    c.get(&url).send().await.map_err(|_| "sin respuesta".to_string())?;
    Ok(t.elapsed().as_millis())
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![get_settings, register, connect, disconnect, status, public_ip, ping])
        .run(tauri::generate_context!())
        .expect("error al iniciar Platino VPN");
}
