import { EditProductForm } from "./EditProductForm";
import { useEditProduct } from "../model/useEditProduct";
import type { Product } from "@/entities/product";
import {useAppStore} from "@/shared/store/useAppStore.ts";

interface EditProductProps {
    product: Product;
}

/**
 * Фича "Редактировать товар"
 * Управляет формой редактирования, обновлением в сторе и загрузкой изображения
 */
export const EditProduct = ({ product }: EditProductProps) => {
    const { setPage } = useAppStore();
    const {
        form,
        preview,
        fileInputRef,
        isLocked,
        handleChange,
        handleFileChange,
        handleSubmit,
    } = useEditProduct(product);
    const handleSubmitWithRedirect = async (e: React.FormEvent) => {
        await handleSubmit(e);
        setPage("products"); // ← возвращаемся на список товаров
    };
    return (
        <EditProductForm
            form={form}
            preview={preview}
            fileInputRef={fileInputRef}
            isLocked={isLocked}
            onChange={handleChange}
            onFileChange={handleFileChange}
            onSubmit={handleSubmitWithRedirect}
        />
    );
};
