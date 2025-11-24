import { convertFileSrc } from "@tauri-apps/api/core";
import {CustomersTableRowProps} from "@/entities/customer";

export const CustomersTableRow = ({
                                     index,
                                     customer,
                                 }: CustomersTableRowProps) => {


    return (
        <>
            <div

                className="grid grid-cols-[60px_120px_1fr_150px_150px] items-center px-4 py-3 text-sm text-gray-700 hover:bg-blue-50/50 transition-colors cursor-pointer select-none"
            >
                <div className="text-center text-gray-500">{index + 1}</div>

                <div className="flex justify-center">
                    {customer.img ? (
                        <img
                            src={convertFileSrc(customer.img)}
                            alt={customer.name}
                            className="h-14 w-14 rounded-md object-cover border border-gray-200 shadow-sm"
                        />
                    ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-md border border-dashed border-gray-300 text-gray-400 text-lg">
                            —
                        </div>
                    )}
                </div>

                <div className="truncate pl-4 font-medium text-gray-800">{customer.name}</div>
                <div className="text-center text-gray-600">{customer.phone}</div>
                <div className="text-center text-gray-600">{customer.city}</div>
            </div>

        </>
    );
};
