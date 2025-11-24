// createWorkbookExceljs.ts
import ExcelJS from "exceljs";
import type { ExportXlsxData } from "../";
import { readFile, BaseDirectory } from "@tauri-apps/plugin-fs";

function getImageExtension(path: string): "png" | "jpeg" {
    const lower = path.toLowerCase();

    if (lower.endsWith(".png")) return "png";
    if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "jpeg";

    return "png";
}

// 1) Задаём размер ЯЧЕЙКИ под фото
// ширина колонки B (в символах) и высота строки (в pt)
const IMAGE_COL_WIDTH = 24;   // ширина колонки B под фото
const IMAGE_ROW_HEIGHT = 120; // высота строки под фото

export async function createWorkbook(data: ExportXlsxData): Promise<Uint8Array> {
    const { company, client, items } = data;

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Прайс-лист");

    // Колонки по ширине (без "Сумма")
    sheet.columns = [
        { key: "index", width: 4 },                // A
        { key: "image", width: IMAGE_COL_WIDTH },  // B — колонка под фото
        { key: "name",  width: 36 },               // C — Товар (тут будет перенос текста)
        { key: "qty",   width: 14 },               // D
        { key: "price", width: 16 },               // E
    ];

    // ===== Дата создания (берём из данных или текущую) =====
    let createdAtDate: Date;
    const rawCreated =
        (data as any).createdAt ??
        (client as any).createdAt ??
        new Date().toISOString();

    const parsed = new Date(rawCreated);
    createdAtDate = isNaN(parsed.getTime()) ? new Date() : parsed;

    // ===== Заголовок файла =====
    sheet.mergeCells(1, 1, 1, 5); // A1:E1
    const titleCell = sheet.getCell(1, 1);
    titleCell.value = "Прайс-лист";
    titleCell.font = { bold: true, size: 16 };
    titleCell.alignment = { horizontal: "center", vertical: "middle" };
    sheet.getRow(1).height = 26;
    titleCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFEFEFEF" },
    };

    // ===== Блок "Компания / Клиент" =====

    // Строка 2 — заголовки блоков
    sheet.mergeCells(2, 1, 2, 2); // A2:B2 — компания
    sheet.mergeCells(2, 4, 2, 5); // D2:E2 — клиент

    const companyHeader = sheet.getCell(2, 1);
    const clientHeader = sheet.getCell(2, 4);

    companyHeader.value = "КОМПАНИЯ";
    clientHeader.value = "КЛИЕНТ";

    companyHeader.font = { bold: true, size: 11 };
    clientHeader.font = { bold: true, size: 11 };

    companyHeader.alignment = { horizontal: "left", vertical: "middle" };
    clientHeader.alignment = { horizontal: "right", vertical: "middle" };

    // Строка 3 — имена
    sheet.mergeCells(3, 1, 3, 2);
    sheet.mergeCells(3, 4, 3, 5);
    sheet.getCell(3, 1).value = company.name;
    sheet.getCell(3, 4).value = client.name;

    sheet.getCell(3, 1).alignment = { horizontal: "left", vertical: "middle" };
    sheet.getCell(3, 4).alignment = { horizontal: "right", vertical: "middle" };

    // Строка 4 — адрес / город
    sheet.mergeCells(4, 1, 4, 2);
    sheet.mergeCells(4, 4, 4, 5);
    sheet.getCell(4, 1).value = company.address ?? "";
    sheet.getCell(4, 4).value = client.city ?? "";

    sheet.getCell(4, 1).alignment = { horizontal: "left", vertical: "middle" };
    sheet.getCell(4, 4).alignment = { horizontal: "right", vertical: "middle" };

    // Строка 5 — телефон + e-mail
    sheet.mergeCells(5, 1, 5, 2);
    sheet.mergeCells(5, 4, 5, 5);

    const companyContactParts = [
        company.phone?.trim(),
        company.email?.trim(),
    ].filter(Boolean);
    const clientContactParts = [
        client.phone?.trim(),
        client.email?.trim(),
    ].filter(Boolean);

    sheet.getCell(5, 1).value = companyContactParts.join(" · ");
    sheet.getCell(5, 4).value = clientContactParts.join(" · ");

    sheet.getCell(5, 1).alignment = { horizontal: "left", vertical: "middle" };
    sheet.getCell(5, 4).alignment = { horizontal: "right", vertical: "middle" };

    // Фон под блоком компании/клиента
    for (let r = 2; r <= 5; r++) {
        sheet.getRow(r).height = 18;
        for (let c = 1; c <= 5; c++) {
            const cell = sheet.getCell(r, c);
            cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFF9F9F9" },
            };
        }
    }

    // ===== Строка с датой создания =====
    sheet.mergeCells(6, 1, 6, 5);
    const dateCell = sheet.getCell(6, 1);
    dateCell.value = `Дата создания: ${createdAtDate.toLocaleDateString("de-DE")}`;
    dateCell.alignment = { horizontal: "right", vertical: "middle" };
    dateCell.font = { size: 10 };
    sheet.getRow(6).height = 18;

    // Строка 7 — отступ
    const headerRowIndex = 8;

    // ===== Шапка таблицы =====
    const headerRow = sheet.getRow(headerRowIndex);
    headerRow.values = ["№", "Изображение", "Товар", "Количество", "Цена"];
    headerRow.font = { bold: true };
    headerRow.alignment = { vertical: "middle", horizontal: "center" };

    headerRow.eachCell((cell, col) => {
        if (col <= 5) {
            cell.border = {
                top: { style: "thin" },
                left: { style: "thin" },
                bottom: { style: "thin" },
                right: { style: "thin" },
            };
            cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFEFEFEF" },
            };

            const baseAlignment = {
                vertical: "middle" as const,
                horizontal: "center" as const,
            };

            // Для колонки "Товар" включаем перенос текста
            if (col === 3) {
                cell.alignment = { ...baseAlignment, wrapText: true };
            } else {
                cell.alignment = baseAlignment;
            }
        }
    });

    // ===== Строки товаров =====
    let currentRowIndex = headerRowIndex + 1;

    for (const row of items) {
        const excelRow = sheet.getRow(currentRowIndex);

        const qty = row.productQty ?? 0;
        const price = row.price ?? 0;

        excelRow.getCell(1).value = row.index;
        excelRow.getCell(3).value = row.productName;
        excelRow.getCell(4).value = qty;
        excelRow.getCell(5).value = price;

        // Центрируем текст + границы, для "Товар" включаем перенос текста
        excelRow.eachCell((cell, colNumber) => {
            if (colNumber >= 1 && colNumber <= 5) {
                const baseAlignment = {
                    vertical: "middle" as const,
                    horizontal: "center" as const,
                };

                if (colNumber === 3) {
                    // колонка "Товар" — перенос длинного названия
                    cell.alignment = { ...baseAlignment, wrapText: true };
                } else {
                    cell.alignment = baseAlignment;
                }

                cell.border = {
                    top: { style: "thin" },
                    left: { style: "thin" },
                    bottom: { style: "thin" },
                    right: { style: "thin" },
                };
            }
        });

        excelRow.getCell(5).numFmt = "#,##0.00";

        // Высота строки под фото
        excelRow.height = IMAGE_ROW_HEIGHT;

        // Вставляем картинку: ровно в границы ячейки B этой строки
        if (row.image) {
            try {
                const bytes = await readFile(row.image, {
                    baseDir: BaseDirectory.AppLocalData,
                });

                const ext = getImageExtension(row.image);

                const imageId = workbook.addImage({
                    buffer: bytes,
                    extension: ext,
                });

                const topRow = currentRowIndex - 1;

                // 1 ячейка (B{currentRow}) = 1 изображение.
                (sheet as any).addImage(imageId, {
                    tl: { col: 1, row: topRow },      // верхний левый угол B
                    br: { col: 2, row: topRow + 1 },  // нижний правый угол B
                });
            } catch (e) {
                console.error("Не удалось прочитать/вставить картинку:", row.image, e);
            }
        }

        currentRowIndex++;
    }

    const buffer = await workbook.xlsx.writeBuffer();
    return new Uint8Array(buffer as ArrayBuffer);
}
