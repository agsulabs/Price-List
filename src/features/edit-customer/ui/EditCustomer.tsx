import { EditCustomerForm } from "./EditCustomerForm";
import {useAppStore} from "@/shared/store/useAppStore.ts";
import {Customer} from "@/entities/customer";
import {useEditCustomer} from "@/features/edit-customer";
import React from "react";

interface EditCustomerProps {
    customer: Customer;
}

/**
 * Фича "Редактировать товар"
 * Управляет формой редактирования, обновлением в сторе и загрузкой изображения
 */
export const EditCustomer = ({ customer }: EditCustomerProps) => {
    const { setPage } = useAppStore();
    const {
        form,
        preview,
        fileInputRef,
        isLocked,
        handleChange,
        handleFileChange,
        handleSubmit,
    } = useEditCustomer(customer);
    const handleSubmitWithRedirect = async (e: React.FormEvent) => {
        await handleSubmit(e);
        setPage("customers"); // ← возвращаемся на список клиентов
    };
    return (
        <EditCustomerForm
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
