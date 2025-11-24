import { useState } from "react";

import type { Customer } from "@/entities/customer";
import type { Product } from "@/entities/product";
import type { CreatePriceListItem } from "@/entities/price-list-item";

import { usePriceListStore } from "@/entities/price-list";
import { usePriceListItemStore } from "@/entities/price-list-item";
import { useAppStore } from "@/shared/store/useAppStore";

import { convertProductToPriceListItem } from "@/features/add-price-list/lib/convertProductToPriceListItem";

export const useAddPriceList = () => {
    const [selectedClient, setSelectedClient] = useState<Customer | null>(null);
    const [globalPercent, _setGlobalPercent] = useState(0);
    const [items, setItems] = useState<CreatePriceListItem[]>([]);
    const [isSaving, setIsSaving] = useState(false);

    const { add: addPriceList } = usePriceListStore();
    const { addMany } = usePriceListItemStore();
    const { setPage } = useAppStore();

    // --- Добавление продуктов ---
    const addProducts = (products: Product[]) => {
        if (!selectedClient) return;

        const converted = products.map((p) =>
            convertProductToPriceListItem(p, globalPercent)
        );

        setItems((prev) => [...prev, ...converted]);
    };

    // --- Изменение процента у конкретного товара ---
    const changePercent = (productId: number, percent: number) => {
        setItems((prev) =>
            prev.map((item) =>
                item.productId === productId
                    ? {
                        ...item,
                        productPercent: percent,
                        newPrice:
                            item.productPrice +
                            (item.productPrice * percent) / 100,
                    }
                    : item
            )
        );
    };

    // --- Глобальная наценка: обновляет ВСЕ строки ---
    const setGlobalPercent = (percent: number) => {
        _setGlobalPercent(percent);

        setItems((prev) =>
            prev.map((item) => {
                const newPrice =
                    item.productPrice +
                    (item.productPrice * percent) / 100;

                return {
                    ...item,
                    productPercent: percent,
                    newPrice,
                };
            })
        );
    };

    // --- Сохранение прайс-листа + всех товаров ---
    const handleSave = async () => {
        if (!selectedClient || items.length === 0) return;

        setIsSaving(true);

        try {
            const meta = await addPriceList({
                customerName: selectedClient.name,
                customerImage: selectedClient.img ?? "",
                customerEmail: selectedClient.email ?? "",
                customerPhone: selectedClient.phone ?? "",
                customerCity: selectedClient.city ?? "",
            });

            await addMany(
                items.map((item) => ({
                    ...item,
                    priceListId: meta.id,
                }))
            );

            alert("Прайс-лист добавлен");
            setPage("priceLists");
        } finally {
            setIsSaving(false);
        }
    };

    return {
        selectedClient,
        setSelectedClient,

        globalPercent,
        setGlobalPercent,

        items,
        addProducts,
        changePercent,

        handleSave,
        isSaving,
    };
};
