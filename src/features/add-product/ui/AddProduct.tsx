import { AddProductForm } from "./AddProductForm";
import { useAddProduct } from "../model/useAddProduct";

/**
 * Фича "Добавить товар"
 * Управляет формой, загрузкой изображения и добавлением в стор
 */
export const AddProduct = () => {
    const {
        form,
        preview,
        fileInputRef,
        isLocked,
        handleChange,
        handleFileChange,
        handleSubmit,
    } = useAddProduct();

    return (
        <AddProductForm
            form={form}
            preview={preview}
            fileInputRef={fileInputRef}
            isLocked={isLocked}
            onChange={handleChange}
            onFileChange={handleFileChange}
            onSubmit={handleSubmit}
        />
    );
};
