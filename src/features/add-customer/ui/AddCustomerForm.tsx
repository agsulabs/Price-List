import React, { FormEvent } from "react";
import type { Customer } from "@/entities/customer";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";


interface AddCustomerFormProps {
    form: Omit<Customer, "id">;
    preview?: string | null;
    fileInputRef?: React.RefObject<HTMLInputElement | null>;
    isLocked?: boolean;
    onChange: <K extends keyof AddCustomerFormProps["form"]>(
        key: K,
        value: AddCustomerFormProps["form"][K]
    ) => void;
    onFileChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSubmit: (e: FormEvent) => void;
}


export const AddCustomerForm = ({
                                    form,
                                    preview,
                                    fileInputRef,
                                    isLocked,
                                    onChange,
                                    onFileChange,
                                    onSubmit,
                                }: AddCustomerFormProps) => (
    <form
        onSubmit={(e) => {
            e.preventDefault();
            onSubmit(e);
        }}
        className="mx-auto mt-8 max-w-lg space-y-6 rounded-xl border border-gray-200 bg-white p-8 shadow-sm"
    >
        <h2 className="text-2xl font-semibold text-gray-800 text-center">
            Добавление клиента
        </h2>

        {/* Фото */}
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
                Фото клиента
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

        {/* Имя */}
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                Имя клиента
            </label>
            <Input
                placeholder="Введите имя клиента"
                value={form.name}
                onChange={(value) => onChange("name", value)}
            />
        </div>

        {/* Город */}
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                Город
            </label>
            <Input
                placeholder="Введите город"
                value={form.city}
                onChange={(value) => onChange("city", value)}
            />
        </div>

        {/* Email */}
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                Электронная почта
            </label>
            <Input
                placeholder="Введите email"
                value={form.email || ""}
                onChange={(value) => onChange("email", value)}
            />
        </div>

        {/* Телефон */}
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                Телефон
            </label>
            <Input
                placeholder="Введите номер телефона"
                value={form.phone}
                onChange={(value) => onChange("phone", value)}
            />
        </div>

        <div className="pt-2">
            <Button
                type="submit"
                disabled={isLocked}
                className="w-full text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800"
            >
                {isLocked ? "Обработка..." : "Сохранить клиента"}
            </Button>
        </div>
    </form>
);
