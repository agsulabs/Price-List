import { PriceListItemTableRowProps } from "@/entities/price-list-item";
import { convertFileSrc } from "@tauri-apps/api/core";

export const PriceListItemTableRow = ({
                                          index,
                                          priceListItem,
                                      }: PriceListItemTableRowProps) => {
    return (
        <div
            className="
                grid grid-cols-[40px_120px_1fr_70px_80px_80px_100px]
                items-center gap-2
                px-4 py-2
                text-sm text-gray-800
            "
        >
            {/* № */}
            <div className="text-center text-gray-500">
                {index + 1}
            </div>

            {/* Фото */}
            <div className="flex justify-center">
                {priceListItem.productImage ? (
                    <img
                        src={convertFileSrc(priceListItem.productImage)}
                        alt={priceListItem.productName}
                        className="h-12 w-12 rounded-lg object-cover border border-gray-300 shadow-sm"
                    />
                ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-dashed border-gray-400 text-gray-400">
                        —
                    </div>
                )}
            </div>

            {/* Товар */}
            <div className="font-medium truncate">
                {priceListItem.productName}
            </div>

            {/* Кол-во */}
            <div className="text-center text-gray-600">
                {priceListItem.productQuantityIn}
            </div>

            {/* Цена */}
            <div className="text-center font-semibold text-gray-900">
                {priceListItem.productPrice.toFixed(2)} €
            </div>

            {/* % старое */}
            <div className="text-center font-semibold text-blue-600">
                {priceListItem.productPercent}%
            </div>

            {/* Новая цена */}
            <div className="text-center font-bold text-green-700">
                {priceListItem.newPrice.toFixed(2)} €
            </div>
        </div>
    );
};
