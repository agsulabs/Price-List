// features/product/ui/RenderProductsTableRow.tsx

import {Product, ProductTableRow} from "@/entities/product";
import { useContextMenu } from "@/shared/lib/hooks/useContextMenu";
import { buildContextMenu } from "@/shared/lib/menu/buildContextMenu";
import { ContextMenu } from "@/shared/ui/context-menu";

export interface RenderProductsTableRowProps {
    index: number;
    product: Product;
    onEdit: (product: Product) => void;
    onDelete: (id: number) => void;
}

export const RenderProductsTableRow = ({
                                          index,
                                          product,
                                          onEdit,
                                          onDelete,
                                      }: RenderProductsTableRowProps) => {

    const { menuPos, openMenu, closeMenu } = useContextMenu();

    const menuItems = buildContextMenu(
        [
            {
                label: "Удалить",
                onClick: () => onDelete(product.id),
                danger: true,
            },
        ],
        closeMenu
    );

    return (
        <>
            <div
                onDoubleClick={() => onEdit(product)}
                onContextMenu={openMenu}
                className="cursor-pointer hover:bg-blue-50/50 transition-colors select-none"
            >
                <ProductTableRow index={index} product={product} />
            </div>

            {menuPos && (
                <ContextMenu
                    items={menuItems}
                    position={menuPos}
                    onClose={closeMenu}
                />
            )}
        </>
    );
};
