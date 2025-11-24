
import type { Customer } from "@/entities/customer";
import type { CreatePriceList } from "@/entities/price-list";

export function convertClientToPriceList(client: Customer): CreatePriceList {
    return {
        customerName: client.name,
        customerImage: client.img ?? "",
        customerEmail: client.email ?? "",
        customerPhone: client.phone ?? "",
        customerCity: client.city ?? "",
    };
}
