import { EditProduct } from "@/features/edit-product";
import { useProductStore } from "@/entities/product";

export const EditProductPage = () => {
    const { selectedProduct } = useProductStore();

    if (!selectedProduct) {
        return (
            <main className="mx-auto max-w-[1200px] px-4 py-6">
                <h1 className="text-2xl font-semibold mb-4">Редактировать товар</h1>
                <p className="text-gray-500">Товар не выбран</p>
            </main>
        );
    }

    return (
        <main className="mx-auto max-w-[1200px] px-2 sm:px-4 py-6">
            <h1 className="mb-6 text-2xl font-semibold text-gray-800">
                Редактировать товар
            </h1>
            <EditProduct product={selectedProduct} />
        </main>
    );
};
