import { PriceListTableRowProps } from "../";

export const PriceListRow = ({ index, priceList }: PriceListTableRowProps) => {
    return (
        <div className="grid grid-cols-[60px_1fr] items-center px-4 py-3">
            <div className="text-center text-gray-500">
                {index + 1}
            </div>

            <div className="truncate pl-4 font-medium text-gray-800">
                Прайс создан:{" "}
                {new Date(priceList.createdAt).toLocaleDateString("de-DE")}
                {" "}для {priceList.customerName}
            </div>
        </div>
    );
};
