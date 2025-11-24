
export interface Customer {
    id:number;
    img: string,
    name: string;
    email: string;
    phone: string;
    city: string;
}

export interface CustomerStore {
    customers: Customer[];
    isLoading: boolean;
    isSaving: boolean;
    isDeleting: boolean;
    selectedCustomer: Customer | null;

    load: () => Promise<void>;
    add: (customer: CreateCustomer) => Promise<void>;
    update: (customer: Customer) => Promise<void>;
    remove: (id: number) => Promise<void>;
    selectCustomer: (c: Customer | null) => void;
}
export type CreateCustomer = Omit<Customer, "id">;
export type UpdateCustomer = Partial<CreateCustomer> & { id: number };

export interface CustomersTableRowProps{
    index: number;
    customer: Customer;
}
