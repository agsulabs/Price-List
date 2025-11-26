// src/shared/lib/fs/deleteFileSafe.ts
import { exists, remove, BaseDirectory } from "@tauri-apps/plugin-fs";

/**
 * Безопасно удаляет файл по пути.
 * Ничего не делает, если путь пустой или файла нет.
 * Ошибки логирует, но не кидает дальше.
 */
export async function deleteFileSafe(
    path: string | null | undefined,
    baseDir: BaseDirectory = BaseDirectory.AppLocalData
): Promise<void> {
    try {
        if (!path) return;

        const normalized = path.trim();
        if (!normalized) return;

        const fileExists = await exists(normalized, { baseDir });
        if (!fileExists) return;

        await remove(normalized, { baseDir });
    } catch (error) {
        console.error("[deleteFileSafe] Failed to delete file:", path, error);
    }
}
