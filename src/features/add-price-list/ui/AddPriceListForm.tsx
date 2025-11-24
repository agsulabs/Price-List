import { useState } from "react";

import type { Customer } from "@/entities/customer";
import type { Product } from "@/entities/product";
import type { CreatePriceListItem } from "@/entities/price-list-item";

import { ClientSelect } from "./ClientSelect";
import { ClientPreview } from "./ClientPreview";
import { SelectProductModal } from "./SelectProductModal";
import { PriceListFormTableRow } from "./PriceListFormTableRow";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";


export interface AddPriceListFormProps {
    selectedClient: Customer | null;
    onSelectClient: (client: Customer | null) => void;

    globalPercent: number;
    onChangeGlobalPercent: (num: number) => void;

    items: CreatePriceListItem[];
    onPercentChange: (productId: number, percent: number) => void;

    onAddProducts: (products: Product[]) => void;

    onSave: () => void;
    isSaving: boolean;
}

export const AddPriceListForm = ({
                                     selectedClient,
                                     onSelectClient,
                                     globalPercent,
                                     onChangeGlobalPercent,
                                     items,
                                     onPercentChange,
                                     onAddProducts,
                                     onSave,
                                     isSaving,
                                 }: AddPriceListFormProps) => {

    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="space-y-8 p-4">

            {/* === СЕКЦИЯ 1: Клиент + управление === */}
            <section className="rounded-xl bg-white p-4 shadow-sm">

                {/* Заголовок */}
                <div className="border-b border-gray-200 bg-gray-50/70 px-4 py-3 rounded-t-xl">
                    <h3 className="text-sm font-medium text-gray-700 tracking-tight">
                        Клиент и настройки наценки
                    </h3>
                </div>

                {/* Контент в 2 колонки */}
                <div className="grid grid-cols-2 gap-6 p-4">

                    {/* ЛЕВАЯ КОЛОНКА — превью клиента */}
                    <ClientPreview client={selectedClient} />

                    {/* ПРАВАЯ КОЛОНКА — выбор + наценка + кнопка */}
                    <div className="flex flex-col gap-6">

                        {/* Выбор клиента */}
                        <ClientSelect onSelect={onSelectClient} />

                        {/* Наценка */}
                        <div className="flex items-center justify-end gap-4">

                            {/* Лейбл как в ClientSelect */}
                            <span className="text-base font-semibold text-gray-900 leading-none">
        Наценка (%):
    </span>

                            {/* Красивый input */}
                            <Input
                                type="number"
                                placeholder="0"
                                value={String(globalPercent)}
                                onChange={(val) => onChangeGlobalPercent(Number(val))}
                                className="w-[120px]
                                                rounded-lg border border-gray-300
                                                bg-white px-3 py-2.5
                                                text-gray-900 text-sm font-medium
                                                shadow-sm
                                                focus:border-blue-500
                                                focus:ring-2 focus:ring-blue-200
                                                outline-none
                                                transition
                                            "
                            />
                        </div>

                        {/* Добавить товар */}
                        <div className="flex justify-end">
                            <Button
                                type="button"
                                size="md"
                                variant="primary"
                                disabled={!selectedClient}
                                onClick={() => setIsModalOpen(true)}
                            >
                                Добавить товар
                            </Button>
                        </div>
                    </div>

                </div>
            </section>


            {/* === СЕКЦИЯ 2: Таблица === */}
            <section className="rounded-xl bg-white p-4 shadow-sm">
                <PriceListFormTableRow
                    items={items}
                    onPercentChange={onPercentChange}
                />
            </section>

            {/* === МОДАЛКА === */}
            <SelectProductModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSelect={(products) => {
                    onAddProducts(products);
                    setIsModalOpen(false);
                }}
            />

            {/* === СЕКЦИЯ 3: Кнопка === */}
            <section className="rounded-xl bg-white p-4 shadow-sm">
                <div className="flex justify-end">
                    <Button
                        type="button"
                        size="md"
                        onClick={onSave}
                        disabled={isSaving}
                    >
                        {isSaving ? "Сохранение..." : "Сохранить прайс-лист"}
                    </Button>
                </div>
            </section>

        </div>
    );
};
