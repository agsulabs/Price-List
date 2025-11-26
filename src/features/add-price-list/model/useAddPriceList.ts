import { useState } from "react";

import type { Customer } from "@/entities/customer";
import type { Product } from "@/entities/product";
import type { CreatePriceListItem } from "@/entities/price-list-item";

import { usePriceListStore } from "@/entities/price-list";
import { usePriceListItemStore } from "@/entities/price-list-item";
import { useAppStore } from "@/shared/store/useAppStore";

import { convertProductToPriceListItem } from "@/features/add-price-list/lib/convertProductToPriceListItem";
import { convertClientToPriceList } from "@/features/add-price-list/lib/convertClientToPriceList";
import { copyFileSafe } from "@/shared/lib/fs/copyFileSafe";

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

        void (async () => {
            const converted = await Promise.all(
                products.map(async (p) => {
                    const snapshotPath = await copyFileSafe(p.img, "price_list_images");
                    const finalPath = snapshotPath ?? p.img;

                    return convertProductToPriceListItem(p, globalPercent, finalPath);
                })
            );

            setItems((prev) => [...prev, ...converted]);
        })();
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
            const clientSnapshotPath = selectedClient.img
                ? await copyFileSafe(selectedClient.img, "price_list_clients")
                : "";

            const payload = convertClientToPriceList(
                selectedClient,
                clientSnapshotPath || selectedClient.img || ""
            );

            const meta = await addPriceList(payload);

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
