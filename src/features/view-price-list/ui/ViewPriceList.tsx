import { useEffect, useMemo, useState } from "react";
import { Input } from "@/shared/ui/input";

import {
    usePriceListItemStore,
    PriceListItemTableRow
} from "@/entities/price-list-item";
import { usePriceListStore } from "@/entities/price-list";

export const ViewPriceList = () => {
    const { priceListItems, loadByPriceListId, isLoading } = usePriceListItemStore();
    const { selectedPriceList } = usePriceListStore();

    const [query, setQuery] = useState("");

    useEffect(() => {
        if (selectedPriceList) {
            void loadByPriceListId(selectedPriceList.id);
        }
    }, [selectedPriceList, loadByPriceListId]);

    const filtered = useMemo(() => {
        if (!query.trim()) return priceListItems;
        const q = query.toLowerCase();
        return priceListItems.filter((c) =>
            c.productName?.toLowerCase().includes(q)
        );
    }, [priceListItems, query]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-8 text-gray-500">
                Загрузка...
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50/70 px-4 py-3">
                <h3 className="text-sm font-medium text-gray-700 tracking-tight">
                    Товары в прайс-листе: {filtered.length}
                </h3>

                <Input
                    type="text"
                    placeholder="Поиск по названию..."
                    value={query}
                    onChange={(val) => setQuery(val)}
                />
            </div>

            {/* Table Header */}
            <div
                className="
                    grid
                    grid-cols-[60px_120px_1fr_100px_100px_80px_120px]
                    items-center
                    border-b border-gray-100
                    bg-gray-50/50
                    px-4 py-2.5
                    text-xs font-semibold uppercase tracking-wide text-gray-500
                "
            >
                <div className="text-center">№</div>
                <div className="text-center">Фото</div>
                <div className="pl-2">Товар</div>
                <div className="text-center">Кол-во</div>
                <div className="text-center">Цена</div>
                <div className="text-center">%</div>
                <div className="text-center">Новая цена</div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-gray-100">
                {filtered.map((p, i) => (
                    <PriceListItemTableRow
                        key={p.id}
                        index={i}
                        priceListItem={p}
                    />
                ))}
            </div>

            {/* Empty state */}
            {filtered.length === 0 && (
                <div className="py-8 text-center text-gray-500 text-sm">
                    Ничего не найдено по запросу «{query}»
                </div>
            )}
        </div>
    );
};
