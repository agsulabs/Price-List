
import { convertFileSrc } from "@tauri-apps/api/core";
import {ProductTableRowProps} from "@/entities/product";



export const ProductTableRow = ({
                                    index,
                                    product,
                                }: ProductTableRowProps) => {


    return (
        <div className="grid grid-cols-[60px_120px_1fr_150px_100px] items-center px-4 py-3 text-sm text-gray-700">
            <div className="text-center text-gray-500">{index + 1}</div>

            <div className="flex justify-center">
                {product.img ? (
                    <img
                        src={convertFileSrc(product.img)}
                        alt={product.name}
                        className="h-14 w-14 rounded-md object-cover border border-gray-200 shadow-sm"
                    />
                ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-md border border-dashed border-gray-300 text-gray-400 text-lg">
                        —
                    </div>
                )}
            </div>

            <div className="truncate pl-4 font-medium text-gray-800">{product.name}</div>
            <div className="text-center text-gray-600">{product.quantity}</div>
            <div className="text-center font-semibold text-gray-900">{product.price} €</div>
        </div>
    );
};

