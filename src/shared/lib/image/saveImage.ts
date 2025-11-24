import {
    writeFile,
    mkdir,
    exists,
    BaseDirectory,
} from "@tauri-apps/plugin-fs";
import { appLocalDataDir, join } from "@tauri-apps/api/path";
import { resizeImage } from "./resizeImage";

/**
 * Сохраняет изображение в локальную папку приложения
 * и возвращает абсолютный путь.
 *
 * @param file - исходный файл (File)
 * @param folder - папка внутри AppLocalData (например: "clients_images")
 * @param prefix - префикс имени файла ("customer", "product")
 */
export async function saveImage(
    file: File,
    folder: string,
    prefix: string
): Promise<string> {
    const resized = await resizeImage(file);
    const fileName = `${prefix}_${Date.now()}.jpg`;

    const folderExists = await exists(folder, {
        baseDir: BaseDirectory.AppLocalData,
    });

    if (!folderExists) {
        await mkdir(folder, {
            baseDir: BaseDirectory.AppLocalData,
            recursive: true,
        });
    }

    await writeFile(
        `${folder}/${fileName}`,
        new Uint8Array(await resized.arrayBuffer()),
        { baseDir: BaseDirectory.AppLocalData }
    );

    const baseDir = await appLocalDataDir();
    return await join(baseDir, folder, fileName);
}
