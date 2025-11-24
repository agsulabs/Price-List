// entities/product/model/store.ts
import { create } from "zustand";

import {productApi, ProductStore} from "@/entities/product";



export const useProductStore = create<ProductStore>((set) => ({
    products: [],
    isLoading: false,
    selectedProduct: null,


    load: async () => {
        set({ isLoading: true });
        const data = await productApi.getAll();
        set({ products: data, isLoading: false });
    },

    add: async (product) => {
        await productApi.create(product);
        const data = await productApi.getAll();
        set({ products: data, selectedProduct: null });
    },

    update: async (product) => {
        await productApi.update(product);
        const data = await productApi.getAll();
        set({ products: data,  selectedProduct: null });
    },

    remove: async (id) => {
        await productApi.delete(id);
        const data = await productApi.getAll();
        set({ products: data });
    },

    selectProduct: (p) => set({ selectedProduct: p }),
}));
