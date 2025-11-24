// entities/price-list/api/priceListDb.ts
import { db } from "@/shared/api/base";
import { initTable } from "@/shared/lib/database/initTable";
import type { CreatePriceList, PriceList } from "@/entities/price-list";

export const priceListApi = {

    /** Создаёт таблицу META прайс-листов */
    initPriceListTable: async (): Promise<void> => {
        await initTable(db, "priceLists", {
            id: "INTEGER PRIMARY KEY AUTOINCREMENT",

            customerName: "TEXT NOT NULL",
            customerImage: "TEXT",
            customerEmail: "TEXT",
            customerPhone: "TEXT",
            customerCity: "TEXT",

            createdAt: "TEXT NOT NULL"
        });
    },

    /** Получить все прайс-листы */
    async getAll(): Promise<PriceList[]> {
        try {
            const result = await db.query<PriceList>(
                "SELECT * FROM priceLists ORDER BY createdAt DESC"
            );

            return Array.isArray(result) ? result : [];
        } catch (err) {
            console.error("Ошибка при получении прайс-листов:", err);
            throw err;
        }
    },

    /** Создать META прайс-лист */
    async addPriceList(data: CreatePriceList): Promise<PriceList> {
        try {
            const {
                customerName,
                customerImage,
                customerEmail,
                customerPhone,
                customerCity
            } = data;

            const createdAt = new Date().toISOString();

            // ВАЖНО: ОДИН ЗАПРОС → RETURNING id
            const result = await db.query<{ id: number }>(
                `INSERT INTO priceLists (
                customerName,
                customerImage,
                customerEmail,
                customerPhone,
                customerCity,
                createdAt
            ) VALUES (?, ?, ?, ?, ?, ?)
            RETURNING id`,
                [
                    customerName,
                    customerImage ?? "",
                    customerEmail ?? "",
                    customerPhone ?? "",
                    customerCity ?? "",
                    createdAt
                ]
            );

            const id = result[0].id;

            return {
                id,
                customerName,
                customerImage: customerImage ?? "",
                customerEmail: customerEmail ?? "",
                customerPhone: customerPhone ?? "",
                customerCity: customerCity ?? "",
                createdAt
            };

        } catch (err) {
            console.error("Ошибка при создании прайс-листа:", err);
            throw err;
        }
    },


    /** Удалить прайс-лист */
    async deletePriceList(id: number): Promise<boolean> {
        try {
            const result = await db.execute(
                "DELETE FROM priceLists WHERE id = ?",
                [id]
            );

            return (result.rowsAffected ?? 0) > 0;
        } catch (err) {
            console.error("Ошибка при удалении прайс-листа:", err);
            throw err;
        }
    },

};
