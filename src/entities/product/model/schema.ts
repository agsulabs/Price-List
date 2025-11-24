// entities/product/model/schema.ts
import { z } from "zod";

export const productSchema = z.object({
    img: z.string().optional(),
    name: z
        .string()
        .min(1, "Введите название")
        .max(100, "Слишком длинное название"),
    quantity: z
        .number()
        .nonnegative("Количество не может быть отрицательным"),
    price: z
        .number()
        .nonnegative("Цена не может быть отрицательной"),
});

export type ProductFormData = z.infer<typeof productSchema>;
