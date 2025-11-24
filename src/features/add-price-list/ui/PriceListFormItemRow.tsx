

import type { CreatePriceListItem } from "@/entities/price-list-item";
import {convertFileSrc} from "@tauri-apps/api/core";

interface Props {
    index: number;
    item: CreatePriceListItem;
}

export const PriceListFormItemRow = ({ index, item }: Props) => {
    return (
        <>
            <div className="text-center">{index + 1}</div>

            <img
                src={convertFileSrc(item.productImage)}
                className="h-14 w-14 object-cover rounded border"
                alt=""
            />

            <div className="pl-2 text-sm font-medium">{item.productName}</div>

            <div className="text-center">{item.productQuantityIn}</div>

            <div className="text-center">{item.productPrice} €</div>

            <div className="text-center text-gray-500">
                {item.productPercent}%
            </div>

            <div className="text-center font-semibold">{item.newPrice} €</div>
        </>
    );
};
