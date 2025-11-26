// src/shared/lib/fs/copyFileSafe.ts
import {
    exists,
    mkdir,
    copyFile,
    BaseDirectory,
} from "@tauri-apps/plugin-fs";

function generateFileName(ext: string): string {
    const rand = Math.random().toString(36).slice(2, 10);
    const ts = Date.now();
    return `${ts}-${rand}${ext}`;
}

/**
 * Копирует файл в целевую папку и возвращает НОВЫЙ относительный путь.
 * Если srcPath пустой или файла нет — вернёт null.
 */
export async function copyFileSafe(
    srcPath: string | null | undefined,
    targetDir: string,
    baseDir: BaseDirectory = BaseDirectory.AppLocalData
): Promise<string | null> {
    try {
        if (!srcPath) return null;

        const src = srcPath.trim();
        const dir = targetDir.trim().replace(/^[\\/]+|[\\/]+$/g, "");
        if (!src || !dir) return null;

        const srcExists = await exists(src, { baseDir });
        if (!srcExists) return null;

        // создаём папку, если её нет
        const dirExists = await exists(dir, { baseDir });
        if (!dirExists) {
            await mkdir(dir, { baseDir });
        }

        // берём расширение исходного файла
        const lastDot = src.lastIndexOf(".");
        const ext = lastDot !== -1 ? src.slice(lastDot) : "";

        const fileName = generateFileName(ext);
        const destPath = `${dir}/${fileName}`;

        await copyFile(src, destPath, {
            fromPathBaseDir: baseDir,
            toPathBaseDir: baseDir,
        });

        return destPath;
    } catch (error) {
        console.error("[copyFileSafe] Failed to copy file:", srcPath, error);
        return null;
    }
}
