import {Customer, useCustomerStore} from "@/entities/customer";

import {useFormChange} from "@/shared/lib/form/useFormChange.tsx";
import {saveImage} from "@/shared/lib/image";
import {useAppStore} from "@/shared/store/useAppStore.ts";
import {useImageForm} from "@/shared/lib/hooks";
import {FormEvent} from "react";

type CustomerForm = Omit<Customer,"id">

export const useAddCustomer = () =>{

    const { add } = useCustomerStore();
    const { setPage } = useAppStore();
    const { form, setForm, handleChange } = useFormChange<CustomerForm>({
        img: "",
        name: "",
        city: "",
        email: "",
        phone: "",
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
                imgPath = await saveImage(file, "capstor_images", "customer");
            }

            await add({
                img: imgPath,
                name: form.name,
                city: form.city,
                email: form.email,
                phone: form.phone,
            });

            alert("Клиент добавлен");

            setPage("customers");
            // очистка формы
            setForm({ img: "", name: "", city: "", email: "", phone: ""});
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
}
