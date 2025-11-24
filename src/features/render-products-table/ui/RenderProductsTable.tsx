// features/product/ui/RenderProductsTable.tsx

import { useEffect, useMemo, useState } from "react";
import { useProductStore } from "@/entities/product/model/store";
import { useAppStore } from "@/shared/store/useAppStore";
import { RenderProductsTableRow } from "./RenderProductsTableRow.tsx";
import { Input } from "@/shared/ui/input";

export const RenderProductsTable = () => {
    const { products, isLoading, load, selectProduct, remove } = useProductStore();
    const { setPage } = useAppStore();
    const [query, setQuery] = useState("");

    useEffect(() => {
        void load();
    }, [load]);

    const filtered = useMemo(() => {
        if (!query.trim()) return products;
        const q = query.toLowerCase();
        return products.filter((p) => p.name.toLowerCase().includes(q));
    }, [products, query]);

    const handleEdit = (product: any) => {
        selectProduct(product);
        setPage("editProduct");
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-8 text-gray-500">
                Загрузка...
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="flex items-center justify-center rounded-md border border-dashed border-gray-300 bg-gray-50 py-8 text-gray-500">
                Нет товаров в базе
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50/70 px-4 py-3">
                <h3 className="text-sm font-medium text-gray-700 tracking-tight">
                    Товары: {filtered.length}
                </h3>

                <Input
                    type="text"
                    placeholder="Поиск по названию..."
                    value={query}
                    onChange={(val) => setQuery(val)}
                />
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-[60px_120px_1fr_150px_100px] items-center border-b border-gray-100 bg-gray-50/50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                <div className="text-center">№</div>
                <div className="text-center">Фото</div>
                <div className="text-left pl-4">Название</div>
                <div className="text-center">Кол-во</div>
                <div className="text-center">Цена</div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-gray-100">
                {filtered.map((p, i) => (
                    <RenderProductsTableRow
                        key={p.id}
                        index={i}
                        product={p}
                        onEdit={handleEdit}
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
