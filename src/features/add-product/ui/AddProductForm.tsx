import React, { FormEvent } from "react";
import type { Product } from "@/entities/product";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";

interface AddProductFormProps {
    form: Pick<Product, "img" | "name" | "quantity" | "price">;
    preview?: string | null;
    fileInputRef?: React.RefObject<HTMLInputElement | null>;
    isLocked?: boolean;
    onChange: <K extends keyof AddProductFormProps["form"]>(
        key: K,
        value: AddProductFormProps["form"][K]
    ) => void;
    onFileChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSubmit: (e: FormEvent) => void;
}

export const AddProductForm = ({
                                   form,
                                   preview,
                                   fileInputRef,
                                   isLocked,
                                   onChange,
                                   onFileChange,
                                   onSubmit,
                               }: AddProductFormProps) => (
    <form
        onSubmit={(e) => {
            e.preventDefault();
            onSubmit(e);
        }}
        className="mx-auto mt-8 max-w-lg space-y-6 rounded-xl border border-gray-200 bg-white p-8 shadow-sm"
    >
        <h2 className="text-2xl font-semibold text-gray-800 text-center">
            Добавление товара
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
                        className="h-40 w-40 rounded-lg object-cover shadow-sm"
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
                placeholder="Например: Переключатель задний"
                value={form.name}
                onChange={(value) => onChange("name", value)}
            />
        </div>

        {/* Количество */}
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                Количество на складе
            </label>
            <Input
                type="integer"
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
                type="decimal"
                placeholder="Введите цену"
                value={String(form.price)}
                onChange={(value) => onChange("price", Number(value))}
            />
        </div>

        <div className="pt-2">
            <Button
                type="submit"
                disabled={isLocked}
                className="w-full text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800"
            >
                {isLocked ? "Обработка..." : "Сохранить товар"}
            </Button>
        </div>
    </form>
);
