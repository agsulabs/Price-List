import { db } from "@/shared/api/base";
import {initTable} from "@/shared/lib/database";
import {CreateCustomer, Customer, UpdateCustomer} from "@/entities/customer";
export type { Customer } from "../model"


export const customerApi = {
    /** Создаёт таблицу, если она не существует */
    initCustomerTable: async (): Promise<void> => {
        await initTable(db, "customers", {
            id: "INTEGER PRIMARY KEY AUTOINCREMENT",
            img: "TEXT",
            name: "TEXT NOT NULL",
            email: "TEXT",
            phone: "TEXT NOT NULL",
            city: "TEXT NOT NULL",
        });
    },

    async getAllCustomers(): Promise<Customer[]> {
        try {
            const result = await db.query<Customer>(
                "SELECT * FROM customers ORDER BY name ASC"
            );
            return Array.isArray(result) ? result : [];
        } catch (err) {
            throw err;  // передаем на верх для обработки при вызове
        }
    },
    async addCustomer(data: CreateCustomer): Promise<Customer> {
        try {
            const { img, name, email, phone, city } = data;
            const result = await db.execute(
                "INSERT INTO customers (img, name, email, phone, city) VALUES (?, ?, ?, ?, ?)",
                [img ?? "", name, email, phone, city]
            );

            const id = result.lastInsertId ?? 0;
            return { id, img, name, email, phone, city } as Customer;
        } catch (err) {
            throw err;  // передаем на верх для обработки при вызове

        }
    },
    async updateCustomer(data: UpdateCustomer): Promise<Customer | null> {
        try {
            const { id, ...fields } = data;
            if (!id || Object.keys(fields).length === 0) return null;

            const set = Object.keys(fields)
                .map((k) => `${k} = ?`)
                .join(", ");
            const values = Object.values(fields);

            const result = await db.execute(
                `UPDATE customers SET ${set} WHERE id = ?`,
                [...values, id]
            );

            if ((result.rowsAffected ?? 0) > 0) {
                return { id, ...fields } as Customer;
            }
            return null;
        } catch (err) {
            throw err; // обработка выше
        }
    },
    async deleteCustomer(id: number): Promise<boolean> {
        try {
            const result = await db.execute(
                "DELETE FROM customers WHERE id = ?",
                [id]
            );
            // Возвращаем true, если удалена хотя бы одна строка
            return (result.rowsAffected ?? 0) > 0;
        } catch (err) {
            // Пробрасываем ошибку наверх для обработки
            throw err;
        }
    }
}
