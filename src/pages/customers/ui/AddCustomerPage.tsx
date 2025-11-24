import {AddCustomer} from "@/features/add-customer";


export const AddCustomerPage = () => {
    return (
        <main className="mx-auto max-w-[1200px] px-2 sm:px-4 py-6">
            <h1 className="mb-6 text-2xl font-semibold text-gray-800">
                Добавить клиента
            </h1>
            <AddCustomer />
        </main>
    );
};
