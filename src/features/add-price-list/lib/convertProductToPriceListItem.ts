import { Product } from "@/entities/product";
import { CreatePriceListItem } from "@/entities/price-list-item";

export function convertProductToPriceListItem(
    product: Product,
    percent: number
): CreatePriceListItem {
    return {
        priceListId: 0, // временно, заменится при сохранении

        productId: product.id,          // ← ДОБАВИЛИ

        productName: product.name,
        productImage: product.img,
        productQuantityIn: product.quantity,
        productPrice: product.price,
        productPercent: percent,
        newPrice: product.price + (product.price * percent) / 100,
    };
}
