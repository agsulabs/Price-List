import { create } from "zustand";
import {priceListApi, PriceListStore} from "@/entities/price-list";

export const usePriceListStore = create<PriceListStore>((set) => ({
    priceLists: [],
    isLoading: false,
    isSaving: false,
    isDeleting: false,
    selectedPriceList: null,

    load: async () => {
        set({ isLoading: true });
        const data = await priceListApi.getAll();
        set({ priceLists: data, isLoading: false });
    },

    add: async (priceList) => {
        set({ isSaving: true });
        const created = await priceListApi.addPriceList(priceList);

        const updated = await priceListApi.getAll();
        set({ priceLists: updated, isSaving: false });

        return created;
    },

    remove: async (id) => {
        set({ isDeleting: true });
        await priceListApi.deletePriceList(id);

        const updated = await priceListApi.getAll();
        set({ priceLists: updated, isDeleting: false });
    },

    selectPriceList: (p) => {
        set({ selectedPriceList: p });
    }
}));
