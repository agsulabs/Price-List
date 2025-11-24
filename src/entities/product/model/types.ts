export interface Product {
    id: number;
    img: string;
    name: string;
    quantity: number;
    price: number;
}
export interface ProductStore {
    products: Product[];
    isLoading: boolean;
    selectedProduct: Product | null;


    load: () => Promise<void>;
    add: (product: CreateProduct) => Promise<void>;
    update: (product: Product) => Promise<void>;
    remove: (id: number) => Promise<void>;
    selectProduct: (p: Product | null) => void;
}

export type CreateProduct = Omit<Product, "id">;
export type UpdateProduct = Partial<CreateProduct> & { id: number };

export interface  ProductTableRowProps {
    index: number;
    product: Product;
}
