import type { Customer } from "@/entities/customer";
import type { CreatePriceList } from "@/entities/price-list";

export function convertClientToPriceList(
    client: Customer,
    imagePath: string
): CreatePriceList {
    return {
        customerName: client.name,
        customerImage: imagePath,
        customerEmail: client.email ?? "",
        customerPhone: client.phone ?? "",
        customerCity: client.city ?? "",
    };
}
