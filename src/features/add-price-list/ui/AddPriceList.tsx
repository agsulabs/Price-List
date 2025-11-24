// features/add-price-list/ui/AddPriceList.tsx

import { AddPriceListForm } from "./AddPriceListForm";
import { useAddPriceList } from "../model";

export const AddPriceList = () => {
    const {
        selectedClient,
        setSelectedClient,
        globalPercent,
        setGlobalPercent,
        items,
        addProducts,
        changePercent,
        handleSave,
        isSaving,
    } = useAddPriceList();

    return (
        <AddPriceListForm
            selectedClient={selectedClient}
            onSelectClient={setSelectedClient}
            globalPercent={globalPercent}
            onChangeGlobalPercent={setGlobalPercent}
            items={items}
            onPercentChange={changePercent}
            onAddProducts={addProducts}
            onSave={handleSave}
            isSaving={isSaving}
        />
    );
};
