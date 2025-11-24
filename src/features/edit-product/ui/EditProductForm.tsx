import React, { FormEvent } from "react";
import type { Product } from "@/entities/product";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";

interface EditProductFormProps {
    form: Pick<Product, "img" | "name" | "quantity" | "price">;
    preview?: string | null;
    fileInputRef?: React.RefObject<HTMLInputElement | null>;
    isLocked?: boolean;
    onChange: <K extends keyof EditProductFormProps["form"]>(
        key: K,
        value: EditProductFormProps["form"][K]
    ) => void;
    onFileChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSubmit: (e: FormEvent) => void;
}

/**
 * Форма редактирования товара
 * — превью обновляется корректно, без blob: и 500 ошибок
 */
export const EditProductForm = ({
                                    form,
                                    preview,
                                    fileInputRef,
                                    isLocked,
                                    onChange,
                                    onFileChange,
                                    onSubmit,
                                }: EditProductFormProps) => (
    <form
        onSubmit={(e) => {
            e.preventDefault();
            onSubmit(e);
        }}
        className="mx-auto mt-8 max-w-lg space-y-6 rounded-xl border border-gray-200 bg-white p-8 shadow-sm"
    >
        <h2 className="text-2xl font-semibold text-gray-800 text-center">
            Редактирование товара
        </h2>

        {/* Фото товара */}
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
                Фото товара
            </label>
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={onFileChange}
                className="block w-full cursor-pointer rounded-lg border border-gray-300 bg-gray-50 p-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {preview && (
                <div className="mt-3 flex justify-center">
                    <img
                        src={preview}
                        alt="preview"
                        className="h-40 w-40 rounded-lg object-cover shadow-sm transition-all duration-150"
                    />
                </div>
            )}
        </div>

        {/* Название */}
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                Название товара
            </label>
            <Input
                placeholder="Название"
                value={form.name}
                onChange={(value) => onChange("name", value)}
            />
        </div>

        {/* Количество */}
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                Количество
            </label>
            <Input
                type="number"
                placeholder="Введите количество"
                value={String(form.quantity)}
                onChange={(value) => onChange("quantity", Number(value))}
            />
        </div>

        {/* Цена */}
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                Цена (в $)
            </label>
            <Input
                type="number"
                placeholder="Введите цену"
                value={String(form.price)}
                onChange={(value) => onChange("price", Number(value))}
            />
        </div>

        {/* Кнопка */}
        <div className="pt-2">
            <Button
                type="submit"
                disabled={isLocked}
                className="w-full text-white bg-green-600 hover:bg-green-700 active:bg-green-800"
            >
                {isLocked ? "Сохранение..." : "Сохранить изменения"}
            </Button>
        </div>
    </form>
);
