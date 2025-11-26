// entities/product/model/store.ts
import { create } from "zustand";

import {productApi, ProductStore} from "@/entities/product";
import {deleteFileSafe} from "@/shared/lib/fs/deleteFileSafe.ts";



export const useProductStore = create<ProductStore>((set, get) => ({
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
        const { products } = get();
        const product = products.find((p) => p.id === id);
        const imagePath = product?.img;
        await productApi.delete(id);
        const data = await productApi.getAll();
        set({ products: data });
        if (imagePath) {
            await deleteFileSafe(imagePath);
        }
    },

    selectProduct: (p) => set({ selectedProduct: p }),
}));
