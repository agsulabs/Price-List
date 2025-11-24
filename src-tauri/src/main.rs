#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri_plugin_fs::init as FsPlugin;
use tauri_plugin_opener::init as OpenerPlugin;
use tauri_plugin_sql::Builder as SqlPlugin;

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(SqlPlugin::default().build())
        .plugin(OpenerPlugin())
        .plugin(FsPlugin())
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
