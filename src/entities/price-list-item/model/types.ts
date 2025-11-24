export interface PriceListItem {
    id: number;
    priceListId: number;

    productImage: string;
    productName: string;
    productPrice: number;
    productQuantityIn: number;
    productPercent: number;
    newPrice: number;
}

export interface CreatePriceListItem {
    priceListId: number;
    productId: number;
    productImage: string;
    productName: string;
    productPrice: number;
    productQuantityIn: number;
    productPercent: number;
    newPrice: number;
}

export interface PriceListItemStore {
    priceListItems: PriceListItem[];
    isLoading: boolean ;
    isSaving: boolean;
    isDeleting: boolean;
    selectedPriceListItem: PriceListItem | null;

    load: () => Promise<void>;
    add: (item: CreatePriceListItem) => Promise<void>;
    addMany: (items: CreatePriceListItem[]) => Promise<void>;
    loadByPriceListId: (priceListId: number) => Promise<void>;
    remove: (priceListId: number) => Promise<void>;
    selectPriceListItem: (item: PriceListItem | null) => void;
}

export interface PriceListItemTableRowProps {
    index: number;
    priceListItem: PriceListItem;
}
