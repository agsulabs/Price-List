

export interface PriceList {
    id: number;
    customerName: string;
    customerImage: string;
    customerEmail: string;
    customerPhone: string;
    customerCity: string;
    createdAt: string;
}



// DTO для создания meta
export interface CreatePriceList {
    customerName: string;
    customerImage: string;
    customerEmail: string;
    customerPhone: string;
    customerCity: string;

}

export interface PriceListStore {
    priceLists: PriceList[];
    isLoading: boolean;
    isSaving: boolean;
    isDeleting: boolean;
    selectedPriceList: PriceList | null;

    load: () => Promise<void>;
    add: (priceList: CreatePriceList) => Promise<PriceList>;
    remove: (id: number) => Promise<void>;
    selectPriceList: (p: PriceList | null) => void;
}

export interface PriceListTableRowProps {
    index: number;
    priceList: PriceList;
}
