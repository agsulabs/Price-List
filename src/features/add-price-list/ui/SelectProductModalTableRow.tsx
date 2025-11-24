// features/add-price-list/ui/SelectProductModalTableRow.tsx

import { Product } from "@/entities/product";
import { ProductTableRow } from "@/entities/product/ui/ProductTableRow";

interface SelectProductModalTableRowProps {
    index: number,
    product: Product;
    isSelected: boolean;
    isDisabled: boolean;
    onToggle: (product: Product) => void;
}

export const SelectProductModalTableRow = ({
                                              index,
                                              product,
                                              isSelected,
                                              isDisabled,
                                              onToggle,
                                          }: SelectProductModalTableRowProps) => {
    return (
        <div
            className={`grid grid-cols-[auto_60px] items-center px-4 py-1
                        ${
                isDisabled
                    ? "opacity-50 bg-gray-100"
                    : "hover:bg-gray-50 cursor-pointer"
            }`}
            onClick={() => !isDisabled && onToggle(product)}
        >
            <div>
                <ProductTableRow index={index} product={product} />
            </div>

            <div className="text-center">
                {isDisabled ? (
                    <span className="text-gray-400 text-xs">Добавлен</span>
                ) : (
                    <input
                        type="checkbox"
                        checked={isSelected}
                        readOnly
                        className="h-4 w-4 cursor-pointer"
                    />
                )}
            </div>
        </div>
    );
};
