// features/add-price-list/ui/SelectProductModal.tsx

import { useEffect, useState } from "react";
import { Product } from "@/entities/product";
import { useProductStore } from "@/entities/product/model/store";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { SelectProductModalTableRow } from "./SelectProductModalTableRow";

interface SelectProductModalProps {
    open: boolean;
    onClose: () => void;
    onSelect: (products: Product[]) => void;
}

export const SelectProductModal = ({
                                       open,
                                       onClose,
                                       onSelect,
                                   }: SelectProductModalProps) => {

    const { products, load } = useProductStore();
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState<Product[]>([]);

    useEffect(() => {
        if (open) {
            void load();
            setSelected([]);
            setSearch("");
        }
    }, [open, load]);

    if (!open) return null;

    const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    const toggleSelect = (p: Product) => {
        setSelected((prev) =>
            prev.some((x) => x.id === p.id)
                ? prev.filter((x) => x.id !== p.id)
                : [...prev, p]
        );
    };

    const selectAll = () => {
        if (selected.length === filtered.length) {
            setSelected([]);
        } else {
            setSelected(filtered);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

            <div className="w-[750px] max-h-[85vh] overflow-hidden rounded-xl bg-white shadow-xl flex flex-col">

                {/* === HEADER === */}
                <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50/70 px-5 py-4">
                    <h2 className="text-base font-semibold text-gray-800">
                        Выберите товары
                    </h2>

                    <div className="w-56">
                        <Input
                            placeholder="Поиск…"
                            value={search}
                            onChange={(v) => setSearch(v)}
                        />
                    </div>
                </div>

                {/* === TABLE === */}
                <div className="flex-1 overflow-y-auto">

                    {/* Table Header */}
                    <div className="grid grid-cols-[60px_1fr_80px] border-b border-gray-100 bg-gray-50/50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                        <button
                            onClick={selectAll}
                            className="text-blue-600 hover:underline text-left"
                        >
                            Все
                        </button>

                        <div className="pl-2">Товар</div>

                        <div className="text-center">Выбор</div>
                    </div>

                    {/* Rows */}
                    <div className="divide-y divide-gray-100">
                        {filtered.map((p, i) => (
                            <SelectProductModalTableRow
                                key={p.id}
                                index={i}
                                product={p}
                                isSelected={selected.some((x) => x.id === p.id)}
                                isDisabled={false}
                                onToggle={toggleSelect}
                            />
                        ))}
                    </div>

                    {filtered.length === 0 && (
                        <div className="py-8 text-center text-gray-500 text-sm">
                            Ничего не найдено
                        </div>
                    )}
                </div>

                {/* === FOOTER === */}
                <div className="border-t bg-gray-50 px-4 py-3 flex justify-end gap-3">
                    <Button variant="ghost" onClick={onClose}>
                        Закрыть
                    </Button>

                    <Button
                        variant="primary"
                        disabled={selected.length === 0}
                        onClick={() => {
                            onSelect(selected);
                            onClose();
                        }}
                    >
                        Добавить {selected.length > 0 ? `(${selected.length})` : ""}
                    </Button>
                </div>

            </div>
        </div>
    );
};
