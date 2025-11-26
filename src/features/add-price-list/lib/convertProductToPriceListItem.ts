// features/add-price-list/lib/convertProductToPriceListItem.ts
import type { Product } from "@/entities/product";
import type { CreatePriceListItem } from "@/entities/price-list-item";

export function convertProductToPriceListItem(
    product: Product,
    percent: number,
    imagePath: string
): CreatePriceListItem {
    return {
        priceListId: 0, // временно, заменится при сохранении

        productId: product.id,

        productName: product.name,
        productImage: imagePath,
        productQuantityIn: product.quantity,
        productPrice: product.price,
        productPercent: percent,
        newPrice: product.price + (product.price * percent) / 100,
    };
}
