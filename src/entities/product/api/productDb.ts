// entities/product/api/productDb.ts
import { db } from "@/shared/api/base";
import { initTable } from "@/shared/lib/database/initTable";
import type { Product, CreateProduct, UpdateProduct } from "../model";

export const productApi = {
    /** Создаёт таблицу, если она не существует */
    initProductTable: async (): Promise<void> => {
        await initTable(db, "products", {
            id: "INTEGER PRIMARY KEY AUTOINCREMENT",
            img: "TEXT",
            name: "TEXT NOT NULL",
            quantity: "INTEGER NOT NULL",
            price: "REAL NOT NULL",
        });
    },

    /** Возвращает все товары */
    async getAll(): Promise<Product[]> {
        try {
            const result = await db.query<Product>(
                "SELECT * FROM products ORDER BY name ASC"
            );
            return Array.isArray(result) ? result : [];
        } catch (err) {
            console.error("Ошибка при получении товаров:", err);
            throw err;
        }
    },

    /** Создаёт новый товар и возвращает его */
    async create(data: CreateProduct): Promise<Product> {
        try {
            const { img, name, quantity, price } = data;
            const result = await db.execute(
                "INSERT INTO products (img, name, quantity, price) VALUES (?, ?, ?, ?)",
                [img ?? "", name, Number(quantity), Number(price)]
            );

            const id = result.lastInsertId ?? 0;
            return { id, img, name, quantity, price } as Product;
        } catch (err) {
            console.error("Ошибка при создании товара:", err);
            throw err;
        }
    },

    /** Обновляет товар по ID, возвращает обновлённый объект или null */
    async update(data: UpdateProduct): Promise<Product | null> {
        try {
            const { id, ...fields } = data;
            if (!id || Object.keys(fields).length === 0) return null;

            const set = Object.keys(fields)
                .map((k) => `${k} = ?`)
                .join(", ");
            const values = Object.values(fields);

            const result = await db.execute(
                `UPDATE products SET ${set} WHERE id = ?`,
                [...values, id]
            );

            if ((result.rowsAffected ?? 0) > 0) {
                return { id, ...fields } as Product;
            }
            return null;
        } catch (err) {
            console.error("Ошибка при обновлении товара:", err);
            throw err;
        }
    },

    /** Удаляет товар по ID, возвращает true, если успешно */
    async delete(id: number): Promise<boolean> {
        try {
            const result = await db.execute("DELETE FROM products WHERE id = ?", [id]);
            return (result.rowsAffected ?? 0) > 0;
        } catch (err) {
            console.error("Ошибка при удалении товара:", err);
            throw err;
        }
    },
};
