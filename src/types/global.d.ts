import type Database from "@tauri-apps/plugin-sql";

declare global {
    interface Window {
        db?: Database;
    }
}
