#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
use mae_core::Project;
use std::sync::Mutex;
use tauri::{AppHandle, State};
use tauri_plugin_dialog::DialogExt;

type Active = Mutex<Option<Project>>;

#[tauri::command]
async fn choose(
    app: AppHandle,
    state: State<'_, Active>,
    name: Option<String>,
) -> Result<Option<serde_json::Value>, String> {
    let title = if name.is_some() {
        "Elegir carpeta contenedora"
    } else {
        "Abrir carpeta del proyecto"
    };
    let Some(dir) = app.dialog().file().set_title(title).blocking_pick_folder() else {
        return Ok(None);
    };
    let path = dir.into_path().map_err(|e| e.to_string())?;
    let p = match name {
        Some(n) => mae_core::create(&path, &n)?,
        None => mae_core::open(&path)?,
    };
    let data = serde_json::to_value(&p).map_err(|e| e.to_string())?;
    *state.lock().unwrap() = Some(p);
    Ok(Some(data))
}
#[tauri::command]
fn fragment(state: State<Active>, path: String) -> Result<String, String> {
    state
        .lock()
        .unwrap()
        .as_ref()
        .ok_or("Sin proyecto")?
        .text(&path)
}
#[tauri::command]
fn image(state: State<Active>, path: String) -> Result<tauri::ipc::Response, String> {
    state
        .lock()
        .unwrap()
        .as_ref()
        .ok_or("Sin proyecto")?
        .image(&path)
        .map(tauri::ipc::Response::new)
}
#[tauri::command]
fn save(state: State<Active>, path: String, original: String, text: String) -> Result<(), String> {
    state
        .lock()
        .unwrap()
        .as_ref()
        .ok_or("Sin proyecto")?
        .save(&path, &original, &text)
}
#[tauri::command]
fn draft(state: State<Active>, name: String, text: String) -> Result<serde_json::Value, String> {
    let mut guard = state.lock().unwrap();
    let p = guard.as_mut().ok_or("Sin proyecto")?;
    let path = p.draft(&name, &text)?;
    Ok(serde_json::json!({"raw":p.raw,"path":path}))
}
#[tauri::command]
fn move_draft(
    state: State<Active>,
    path: String,
    original: String,
    name: Option<String>,
) -> Result<serde_json::Value, String> {
    let mut guard = state.lock().unwrap();
    let p = guard.as_mut().ok_or("Sin proyecto")?;
    let next = p.move_draft(&path, &original, name.as_deref())?;
    Ok(serde_json::json!({"raw":p.raw,"path":next}))
}
fn main() {
    tauri::Builder::default()
        .manage(Active::default())
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            choose, fragment, image, save, draft, move_draft
        ])
        .run(tauri::generate_context!())
        .expect("Error al iniciar Machine à Écrire");
}
