import React from "react";
import { PriceList, PriceListRow } from "@/entities/price-list";
import { useContextMenu } from "@/shared/lib/hooks";
import { buildContextMenu } from "@/shared/lib/menu/buildContextMenu";
import { ContextMenu } from "@/shared/ui/context-menu";

export interface RenderPriceListsTableRowProps {
    index: number;
    priceList: PriceList;
    onView: (priceList: PriceList) => void;
    onDelete: (id: number) => void;
}

export const RenderPriceListsTableRow = React.memo(
    ({
         index,
         priceList,
         onView,
         onDelete,
     }: RenderPriceListsTableRowProps) => {
        const { menuPos, openMenu, closeMenu } = useContextMenu();

        const menuItems = buildContextMenu(
            [
                {
                    label: "Удалить",
                    onClick: () => onDelete(priceList.id),
                    danger: true,
                },
            ],
            closeMenu
        );

        return (
            <>
                <div
                    onDoubleClick={() => onView(priceList)}
                    onContextMenu={(e) => openMenu(e)}
                    className="cursor-pointer hover:bg-blue-50/50 transition-colors select-none"
                >
                    <PriceListRow index={index} priceList={priceList} />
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
    }
);
