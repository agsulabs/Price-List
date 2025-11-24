import { save } from "@tauri-apps/plugin-dialog";

export async function selectSavePath(defaultFilename: string) {
    const filePath = await save({
        defaultPath: defaultFilename,
        filters: [
            {
                name: "Excel",
                extensions: ["xlsx"],
            },
        ],
    });

    return filePath; // string | null
}
