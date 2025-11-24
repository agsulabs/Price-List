import {create} from "zustand";
import {CreatePriceListItem, priceListItemApi, PriceListItemStore} from "@/entities/price-list-item";



export const usePriceListItemStore = create<PriceListItemStore>((set) => ({
    priceListItems: [],
    isLoading: false,
    isSaving: false,
    isDeleting: false,
    selectedPriceListItem: null,

    load: async () => {
        set({ isLoading: true });
        const data = await priceListItemApi.getAll();
        set({priceListItems: data, isLoading: false });
    },
    add: async (priceListItem) => {
        set({ isSaving: true });
        await priceListItemApi.addPriceListItem(priceListItem);
        const data = await priceListItemApi.getAll()
        set({priceListItems: data, isSaving: false});
    },

    addMany: async (items: CreatePriceListItem[]) => {
        set({ isSaving: true });
        await priceListItemApi.addMany(items);

        const data = await priceListItemApi.getAll();
        set({ priceListItems: data, isSaving: false });
    },
    loadByPriceListId: async (priceListId: number) => {
        set({ isLoading: true });

        const items = await priceListItemApi.getByPriceListId(priceListId);

        set({
            priceListItems: items,
            isLoading: false,
        });
    },

    remove: async (id) => {
        set({ isDeleting: true});
        await priceListItemApi.deletePriceListItem(id);
        const data = await priceListItemApi.getAll();
        set({ priceListItems: data, isDeleting: false});
    },

    selectPriceListItem:  (p) => {
        set({ selectedPriceListItem: p });
    },

}));
