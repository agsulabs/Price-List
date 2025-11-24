
import { Button } from "@/shared/ui/button";
import {useAppStore} from "@/shared/store/useAppStore.ts";
import {RenderCustomersTable} from "@/features/render-customers-table";

/**
 * Страница списка товаров
 */
export const CustomersPage = () => {
    const { setPage } = useAppStore();

    return (
        <main className="mx-auto max-w-[1200px] px-4 pt-6 pb-10">
            <header className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-gray-800">
                    Список клиентов
                </h2>

                <Button
                    onClick={() => setPage("addCustomer")}
                    className="bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800"
                >
                    Добавить клиента
                </Button>
            </header>

            <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm w-full">
                <RenderCustomersTable />
            </section>
        </main>
    );
};
