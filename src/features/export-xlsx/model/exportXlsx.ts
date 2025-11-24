// exportXlsx.ts
import { selectSavePath } from "../";
import { writeFileToPath } from "../";
import type { ExportXlsxData } from "./";
import { createWorkbook } from "../"; // новый файл/функция

export async function exportXlsx(data: ExportXlsxData) {
    const path = await selectSavePath("PriceList.xlsx");
    if (!path) return;

    // createWorkbook теперь async и возвращает Uint8Array
    const workbookBuffer = await createWorkbook(data);
    await writeFileToPath(path, workbookBuffer);
}
