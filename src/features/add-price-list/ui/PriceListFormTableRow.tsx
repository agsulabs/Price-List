import { CreatePriceListItem } from "@/entities/price-list-item";
import { PriceListFormItemRow } from "./PriceListFormItemRow";
import { Input } from "@/shared/ui/input";
import { useState, useMemo } from "react";

interface PriceListFormTableRowProps {
    items: CreatePriceListItem[];
    onPercentChange: (productId: number, percent: number) => void;
}

export const PriceListFormTableRow = ({ items, onPercentChange }: PriceListFormTableRowProps) => {
    const [query, setQuery] = useState("");

    const filtered = useMemo(() => {
        if (!query.trim()) return items;
        const q = query.toLowerCase();
        return items.filter((i) =>
            i.productName.toLowerCase().includes(q)
        );
    }, [items, query]);

    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50/70 px-4 py-3">
                <h3 className="text-sm font-medium text-gray-700 tracking-tight">
                    Товары: {filtered.length}
                </h3>

                <Input
                    type="text"
                    placeholder="Поиск по товару..."
                    value={query}
                    onChange={(val) => setQuery(val)}
                    className="w-64"
                />
            </div>

            {/* Table Header */}
            <div
                className="
                    grid grid-cols-[60px_120px_1fr_70px_80px_80px_100px_80px]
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
                <div className="text-center">% старое</div>
                <div className="text-center">Новая цена</div>
                <div className="text-center">Наценка %</div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-gray-100">
                {filtered.map((item, index) => (
                    <div
                        key={item.productId}
                        className="
                            grid grid-cols-[60px_120px_1fr_70px_80px_80px_100px_80px]
                            items-center gap-2
                            px-4 py-2
                        "
                    >
                        <PriceListFormItemRow index={index} item={item} />

                        <Input
                            value={String(item.productPercent)}
                            onChange={(val) =>
                                onPercentChange(item.productId, Number(val))
                            }
                            className="w-[60px]"
                        />
                    </div>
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
