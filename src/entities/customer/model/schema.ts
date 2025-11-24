// entities/customer/model/schema.ts
import { z } from "zod";

export const customerSchema = z.object({
    img: z.string().optional(),
    name: z
        .string()
        .min(1, "Введите имя клиента")
        .max(100, "Слишком длинное имя"),
    email: z
        .string()
        .optional()
        .or(z.literal(""))
        .refine(
            (val) =>
                !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val as string),
            { message: "Неверный формат email" }
        ),
    phone: z
        .string()
        .min(5, "Введите телефон")
        .max(20, "Слишком длинный номер"),
    city: z
        .string()
        .min(1, "Введите город")
        .max(100, "Слишком длинное название города"),
});

export type CustomerFormData = z.infer<typeof customerSchema>;
