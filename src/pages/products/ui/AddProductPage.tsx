import { AddProduct } from "@/features/add-product/ui/AddProduct";

export const AddProductPage = () => {
    return (
        <main className="mx-auto max-w-[1200px] px-2 sm:px-4 py-6">
            <h1 className="mb-6 text-2xl font-semibold text-gray-800">
                Добавить товар
            </h1>
            <AddProduct />
        </main>
    );
};
