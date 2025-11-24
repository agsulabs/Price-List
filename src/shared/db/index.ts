import Database from "@tauri-apps/plugin-sql";


/**
 * Возвращает экземпляр базы данных SQLite.
 */
export async function getDb() {
    return await Database.load("sqlite:price-list.database");
}
