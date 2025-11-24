import { writeFile } from "@tauri-apps/plugin-fs";

export async function writeFileToPath(path: string, data: Uint8Array | Buffer) {
    await writeFile(path, data);
}
