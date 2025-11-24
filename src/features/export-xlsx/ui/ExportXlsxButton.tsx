import { Button } from "@/shared/ui/button";

import {exportXlsx, mapToExportXlsxData} from "../";

import { usePriceListStore } from "@/entities/price-list";
import { usePriceListItemStore } from "@/entities/price-list-item";

export const ExportXlsxButton = () => {
    const { selectedPriceList } = usePriceListStore();
    const { priceListItems, loadByPriceListId } = usePriceListItemStore();

    const handleExport = async () => {
        if (!selectedPriceList) return;

        await loadByPriceListId(selectedPriceList.id);

        const company = {
            name: "Capstor",
            address: "Gießen",
            phone: "+49",
            email: "info@capstor.de",
        };

        const data = mapToExportXlsxData({
            company,
            client: selectedPriceList,
            items: priceListItems,
        });

        await exportXlsx(data);
    };

    return (
        <Button
            className="bg-gray-700 text-white hover:bg-gray-800"
            onClick={handleExport}
        >
            Export XLSX
        </Button>
    );
};
