import type {
    CompanyInfo,
    ClientInfo,
    ExportRow,
    ExportXlsxData,
} from "./";
import type { PriceListItem } from "@/entities/price-list-item";
import type { PriceList } from "@/entities/price-list";

interface MapParams {
    company: CompanyInfo;
    client: PriceList; // selectedPriceList
    items: PriceListItem[];
}

/**
 * Преобразует данные стора в структуру ExportXlsxData
 */
export function mapToExportXlsxData({
                                        company,
                                        client,
                                        items,
                                    }: MapParams): ExportXlsxData {
    const clientInfo: ClientInfo = {
        name: client.customerName,
        city: client.customerCity,
        phone: client.customerPhone,
        email: client.customerEmail,
        image: client.customerImage ?? undefined,
    };

    const rows: ExportRow[] = items.map((item, index) => ({
        index: index + 1,
        image: item.productImage ?? undefined,
        productName: item.productName,
        productQty: item.productQuantityIn ?? 0,
        price: item.productPrice,
    }));

    return {
        company,
        client: clientInfo,
        items: rows,
    };
}
