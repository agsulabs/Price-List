// features/render-price-lists-table/ui/RenderPriceListsTable.tsx

import { useAppStore } from "@/shared/store/useAppStore.ts";
import { useEffect, useMemo, useState } from "react";
import { usePriceListStore } from "@/entities/price-list";
import { Input } from "@/shared/ui/input";
import { RenderPriceListsTableRow } from "./RenderPriceListsTableRow";

export const RenderPriceListsTable = () => {
    const { priceLists, isLoading, load, selectPriceList, remove } = usePriceListStore();
    const { setPage } = useAppStore();
    const [query, setQuery] = useState("");

    useEffect(() => {
        void load();
    }, [load]);

    const filtered = useMemo(() => {
        if (!query.trim()) return priceLists;
        const q = query.toLowerCase();
        return priceLists.filter((c) => c.customerName.toLowerCase().includes(q));
    }, [priceLists, query]);

    const handleView = (priceList: any) => {
        selectPriceList(priceList);
        setPage("viewPriceList");
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-8 text-gray-500">
                Загрузка...
            </div>
        );
    }

    if (priceLists.length === 0) {
        return (
            <div className="flex items-center justify-center rounded-md border border-dashed border-gray-300 bg-gray-50 py-8 text-gray-500">
                Нет прайс-листов в базе
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50/70 px-4 py-3">
                <h3 className="text-sm font-medium text-gray-700 tracking-tight">
                    Прайс-листы: {filtered.length}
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
                className="grid grid-cols-[60px_1fr_180px_150px] items-center border-b border-gray-100 bg-gray-50/50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                <div className="text-center">№</div>
                <div className="pl-2">Клиент</div>
                <div className="text-center">Создан</div>
                <div className="text-center">Действия</div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-gray-100">
                {filtered.map((p, i) => (
                    <RenderPriceListsTableRow
                        key={p.id}
                        index={i}
                        priceList={p}
                        onView={handleView}
                        onDelete={remove}
                    />
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="py-8 text-center text-gray-500 text-sm">
                    Ничего не найдено по запросу «{query}»
                </div>
            )}
        </div>
    );
};
