fn main() {
    // La app necesita permisos de administrador para crear el túnel WireGuard.
    let attrs = tauri_build::Attributes::new().windows_attributes(
        tauri_build::WindowsAttributes::new().app_manifest(include_str!("platino.manifest")),
    );
    tauri_build::try_build(attrs).expect("error en build.rs");
}
