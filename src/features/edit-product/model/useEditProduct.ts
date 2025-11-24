import { useEffect, FormEvent } from "react";
import { useProductStore } from "@/entities/product/model/store";
import type { Product } from "@/entities/product";
import { saveImage } from "@/shared/lib/image/saveImage";
import { useFormChange } from "@/shared/lib/form/useFormChange";
import { useImageForm } from "@/shared/lib/hooks";

type ProductForm = Pick<Product, "img" | "name" | "quantity" | "price">;

/**
 * Хук редактирования продукта
 * - управляет формой и изображением
 * - сохраняет изменения в стор
 */
export const useEditProduct = (initialData: Product) => {
    const { update } = useProductStore();

    const { form, setForm, handleChange } = useFormChange<ProductForm>({
        img: initialData.img || "",
        name: initialData.name || "",
        quantity: initialData.quantity || 0,
        price: initialData.price || 0,
    });

    // универсальный хук для работы с изображением
    const {
        preview,
        file,
        fileInputRef,
        isLocked,
        setIsLocked,
        handleFileChange,
        reset,
    } = useImageForm(initialData.img);

    // обновляем форму при изменении продукта
    useEffect(() => {
        setForm({
            img: initialData.img || "",
            name: initialData.name || "",
            quantity: initialData.quantity || 0,
            price: initialData.price || 0,
        });
        reset();
    }, [initialData]);

    const handleSubmit = async (e?: FormEvent) => {
        e?.preventDefault();
        if (isLocked) return;
        setIsLocked(true);

        try {
            let imgPath = form.img;

            if (file) {
                imgPath = await saveImage(file, "capstor_images", "product");
            }

            await update({
                ...initialData,
                img: imgPath,
                name: form.name,
                quantity: form.quantity,
                price: form.price,
            });

            alert("Изменения успешно сохранены");
            reset();
        } finally {
            setIsLocked(false);
        }
    };

    return {
        form,
        preview,
        fileInputRef,
        isLocked,
        handleChange,
        handleFileChange,
        handleSubmit,
    };
};
