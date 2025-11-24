
import {Customer, CustomersTableRow} from "@/entities/customer";

import {ContextMenu} from "@/shared/ui/context-menu";
import {useContextMenu} from "@/shared/lib/hooks";
import {buildContextMenu} from "@/shared/lib/menu/buildContextMenu.ts";

export interface RenderCustomersTableRow {
    index: number;
    customer: Customer;
    onEdit: (customer: Customer) => void;
    onDelete: (id: number) => void;
}
export const RenderCustomersTableRow = ({
                                            index,
                                            customer,
                                            onEdit,
                                            onDelete,
                                        }: RenderCustomersTableRow) => {


    const { menuPos, openMenu, closeMenu } = useContextMenu();

    const menuItems = buildContextMenu(
        [
            {
                label: "Удалить",
                onClick: () => onDelete(customer.id),
                danger: true,
            },
        ],
        closeMenu
    );
    return(

        <>
            <div
                onDoubleClick={() => onEdit(customer)}
                onContextMenu={openMenu}
                className="cursor-pointer hover:bg-blue-50/50 transition-colors select-none"
            >
                <CustomersTableRow index={index} customer={customer} />
            </div>

            {menuPos && (
                <ContextMenu
                    items={menuItems}
                    position={menuPos}
                    onClose={closeMenu}
                />
            )}
        </>
    )
}
