
import {Customer, useCustomerStore} from "@/entities/customer";
import {useFormChange} from "@/shared/lib/form/useFormChange.tsx";
import {useImageForm} from "@/shared/lib/hooks";
import {FormEvent, useEffect} from "react";
import {saveImage} from "@/shared/lib/image";

type CustomerForm = Omit<Customer,  "id">;
/**
 * Хук редактирования клиента
 * - управляет состоянием формы
 * - сохраняет изменения в стор
 * - безопасно показывает превью (без blob)
 */
export const useEditCustomer = (initialData: Customer) => {
    const { update } = useCustomerStore();
    const { form, setForm, handleChange } = useFormChange<CustomerForm>({
        img: initialData.img || "",
        name: initialData.name || "",
        city: initialData.city || "",
        email: initialData.email || "",
        phone: initialData.phone || "",
    });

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
            city: initialData.city || "",
            email: initialData.email || "",
            phone: initialData.phone || "",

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
                imgPath = await saveImage(file, "capstor_images", "customer");
            }

            await update({
                ...initialData,
                img: imgPath,
                name: form.name,
                city: form.city,
                email: form.email,
                phone: form.phone,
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
}
