// shared/lib/validation/baseSchemas.ts
import { z } from 'zod';

export const stringRequired = z.string().min(1, 'Обязательное поле');
export const stringOptional = z.string().optional();

export const numberPositive = z.coerce
    .number()
    .positive('Должно быть > 0');

export const email = z.string().email('Некорректный email');

export const phone = z
    .string()
    .regex(/^[\d\s+()-]+$/, 'Некорректный телефон')
    .min(10, 'Слишком короткий');
