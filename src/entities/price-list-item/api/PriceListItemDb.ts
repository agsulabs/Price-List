import { initTable } from "@/shared/lib/database";
import { db } from "@/shared/api/base";
import type { CreatePriceListItem, PriceListItem } from "../model";

export const priceListItemApi = {

    /** Создаёт таблицу строк прайс-листа */
    initPriceListItemTable: async (): Promise<void> => {
        await initTable(db, "priceListItems", {
            id: "INTEGER PRIMARY KEY AUTOINCREMENT",
            priceListId: "INTEGER NOT NULL",

            productImage: "TEXT",
            productName: "TEXT NOT NULL",
            productPrice: "REAL NOT NULL",
            productQuantityIn: "INTEGER NOT NULL",
            productPercent: "REAL NOT NULL",
            newPrice: "REAL NOT NULL"
        });
    },

    /** Получить ВСЕ строки */
    async getAll(): Promise<PriceListItem[]> {
        try {
            const result = await db.query<PriceListItem>(
                "SELECT * FROM priceListItems ORDER BY id ASC"
            );
            return Array.isArray(result) ? result : [];
        } catch (err) {
            console.error("Ошибка при получении priceListItems:", err);
            throw err;
        }
    },

    /** Добавить одну строку */
    async addPriceListItem(data: CreatePriceListItem): Promise<PriceListItem> {
        try {
            console.log("Date -->", data)
            const {
                priceListId,
                productImage,
                productName,
                productPrice,
                productQuantityIn,
                productPercent,
                newPrice
            } = data;

            const result = await db.execute(
                `INSERT INTO priceListItems (
                    priceListId,
                    productImage,
                    productName,
                    productPrice,
                    productQuantityIn,
                    productPercent,
                    newPrice
                ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
                [
                    priceListId,
                    productImage ?? "",
                    productName,
                    productPrice,
                    productQuantityIn,
                    productPercent,
                    newPrice
                ]
            );

            const id = result.lastInsertId ?? 0;

            return {
                id,
                priceListId,
                productImage,
                productName,
                productPrice,
                productQuantityIn,
                productPercent,
                newPrice
            };
        } catch (err) {
            console.error("Ошибка addPriceListItem:", err);
            throw err;
        }
    },

    /** Добавить много товаров */
    async addMany(items: CreatePriceListItem[]): Promise<void> {
        console.log("Items -->",items);
        try {
            for (const item of items) {
                await this.addPriceListItem(item);
            }
        } catch (err) {
            console.error("Ошибка addMany:", err);
            throw err;
        }
    },

    /** Получить строки по прайсу */
    async getByPriceListId(priceListId: number): Promise<PriceListItem[]> {
        return db.query<PriceListItem>(
            "SELECT * FROM priceListItems WHERE priceListId = ? ORDER BY id ASC",
            [priceListId]
        );
    },

    /** Удалить строки по прайс-листу */
    async deletePriceListItem(priceListId: number): Promise<boolean> {
        try {
            const result = await db.execute(
                "DELETE FROM priceListItems WHERE priceListId = ?",
                [priceListId]
            );

            return (result.rowsAffected ?? 0) > 0;
        } catch (err) {
            console.error("Ошибка deletePriceListItem:", err);
            throw err;
        }
    },
};
