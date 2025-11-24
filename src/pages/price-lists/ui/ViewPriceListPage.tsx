import { ClientInfoSection, ViewPriceList } from "@/features/view-price-list/ui";
import { Button } from "@/shared/ui/button";
import {ExportXlsxButton} from "@/features/export-xlsx";

export const ViewPriceListPage = () => {
    return (
        <main className="mx-auto max-w-[1200px] px-4 pt-6 pb-10">

            <header className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-gray-800">
                    Просмотр прайс-листа
                </h2>

                <div className="flex items-center gap-3">
                    <Button
                        className="bg-blue-600 text-white hover:bg-blue-700"
                        onClick={() => console.log("PRINT")}
                    >
                        Распечатать
                    </Button>
                    <ExportXlsxButton />

                </div>
            </header>

            <section className="mb-6 rounded-lg bg-white p-4 shadow-sm">
                <ClientInfoSection />
            </section>

            <section className="rounded-lg bg-white p-4 shadow-sm">
                <ViewPriceList />
            </section>

        </main>
    );
};
