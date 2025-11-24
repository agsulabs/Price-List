


import {AddCustomerForm, useAddCustomer} from "@/features/add-customer";

/**
 * Фича "Добавить клиента"
 * Управляет формой, загрузкой изображения и добавлением в стор
 */
export const AddCustomer = () => {
    const {
        form,
        preview,
        fileInputRef,
        isLocked,
        handleChange,
        handleFileChange,
        handleSubmit,
    } = useAddCustomer();

    return (
        <AddCustomerForm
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
