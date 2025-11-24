import {create} from "zustand";
import {customerApi, CustomerStore} from "@/entities/customer";


export const useCustomerStore = create<CustomerStore>((set) =>({
    customers: [],
    isLoading: false,
    isSaving: false,
    isDeleting: false,
    selectedCustomer: null,


    load: async () => {
        set({ isLoading: true });
        const data = await customerApi.getAllCustomers();
        set({ customers: data, isLoading: false });
    },
    add: async (customer) => {
        set({ isSaving: true });
        await customerApi.addCustomer(customer)
        const data = await customerApi.getAllCustomers()
        set({ customers:data, isSaving: false });
    },
    update: async (customer) => {
        set({ isSaving: true });
        await customerApi.updateCustomer(customer)
        const data = await customerApi.getAllCustomers();
        set({ customers: data, isSaving: false });
    },
    remove: async (id) => {
        set({ isDeleting: true });
        await customerApi.deleteCustomer(id)
        const data = await customerApi.getAllCustomers();
        set({ customers:data, isDeleting: false });
    },
    selectCustomer: (c) => {
        set({ selectedCustomer: c });
    },

}))

