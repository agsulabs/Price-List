// app/App.tsx
import { DatabaseProvider } from './providers';
import { Header } from '@/widgets/Header';
import { useAppStore } from '@/shared/store/useAppStore';
import {AddProductPage} from "@/pages/products";
import {EditProductPage} from "@/pages/products";
import {ProductsPage} from "@/pages/products";
import {CustomersPage, EditCustomerPage} from "@/pages/customers";
import {AddCustomerPage} from "@/pages/customers/ui/AddCustomerPage.tsx";
import {AddPriceListPage, PriceListsPage, ViewPriceListPage} from "@/pages/price-lists";


export const App = () => {
    const { page } = useAppStore();

    return (
        <DatabaseProvider>
            <div className="min-h-screen bg-gray-50 text-gray-900">
                <Header />
                <main className="mx-auto max-w-[1200px] px-[10px] py-6">
                    {page === 'products' && <ProductsPage />}
                    {page === 'addProduct' && <AddProductPage />}
                    {page === 'editProduct' && <EditProductPage />}
                    {page==='customers' && <CustomersPage />}
                    {page==='addCustomer' && <AddCustomerPage />}
                    {page==='editCustomer' && <EditCustomerPage />}
                    {page==='priceLists' && <PriceListsPage />}
                    {page==='addPriceList' && <AddPriceListPage />}
                    {page==='viewPriceList' && <ViewPriceListPage />}
                    {page === 'settings' && <div className="text-center text-gray-500">Настройки</div>}
                    {page === 'about' && <div className="text-center text-gray-500">О приложении</div>}
                </main>
            </div>
        </DatabaseProvider>
    );
};
