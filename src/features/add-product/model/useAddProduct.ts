import  {  FormEvent } from "react";
import { useProductStore } from "@/entities/product/model/store";
import type { Product } from "@/entities/product";
import { saveImage } from "@/shared/lib/image/saveImage";
import { useFormChange } from "@/shared/lib/form/useFormChange";
import {useImageForm} from "@/shared/lib/hooks"; // ← подключаем твой хук

type ProductForm = Pick<Product, "img" | "name" | "quantity" | "price">;

export const useAddProduct = () => {
    const { add } = useProductStore();

    // ✅ заменяем ручной useState на универсальный хук
    const { form, setForm, handleChange } = useFormChange<ProductForm>({
        img: "",
        name: "",
        quantity: 0,
        price: 0,
    });

    const {
        preview, file, fileInputRef,
        isLocked, setIsLocked,
        handleFileChange, reset
    } = useImageForm();

    const handleSubmit = async (e?: FormEvent) => {
        e?.preventDefault();
        if (isLocked) return;
        setIsLocked(true);

        try {
            let imgPath = form.img;

            if (file) {
                imgPath = await saveImage(file, "capstor_images", "product");
            }

            await add({
                img: imgPath,
                name: form.name,
                quantity: form.quantity,
                price: form.price,
            });

            alert("Товар добавлен");

            // очистка формы
            setForm({ img: "", name: "", quantity: 0, price: 0 });
            reset();
        } finally {
            setIsLocked(false);
        }
    };

    return {
        form,
        preview,
        fileInputRef,
        handleChange,
        handleFileChange,
        handleSubmit,
        isLocked,
    };
};
