import { useCallback, useState } from "react";

/**
 * Универсальный хук для управления состоянием формы.
 *
 * Позволяет работать с любыми объектами формы (ProductForm, CustomerForm и т.д.),
 * сохраняя строгую типизацию и минимизируя количество кода.
 *
 * Пример:
 * ```ts
 * const { form, handleChange } = useFormChange<CustomerForm>({
 *   name: "",
 *   phone: "",
 *   city: "",
 *   email: "",
 *   img: "",
 * });
 *
 * // потом в инпуте:
 * <Input value={form.name} onChange={(e) => handleChange("name", e.target.value)} />
 * ```
 *
 * @template T Тип объекта формы (например, CustomerForm)
 * @param initial Начальные значения формы
 * @returns Объект с полями:
 *  - `form` — текущее состояние формы
 *  - `setForm` — функция для полного обновления формы
 *  - `handleChange` — обработчик изменения одного поля
 */
export const useFormChange = <T extends object>(initial: T) => {
    // Храним текущее состояние формы
    const [form, setForm] = useState<T>(initial);

    /**
     * Универсальный обработчик изменения поля формы.
     *
     * @template K Ключ (название поля) внутри формы
     * @param key Название изменяемого поля (например, "name" или "email")
     * @param value Новое значение этого поля
     */
    const handleChange = useCallback(
        <K extends keyof T>(key: K, value: T[K]) => {
            // Обновляем состояние формы, не теряя другие поля
            setForm((prev) => ({
                ...prev,
                [key]: value,
            }));
        },
        [] // useCallback — чтобы функция не создавалась заново при каждом рендере
    );

    // Возвращаем API для работы с формой
    return { form, setForm, handleChange };
};
