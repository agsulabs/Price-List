import React, { useRef, useState, useEffect } from "react";
import { convertFileSrc } from "@tauri-apps/api/core";

/**
 * Универсальный хук для загрузки и предпросмотра изображений
 * Работает и для добавления, и для редактирования.
 */
export const useImageForm = (initialImage?: string | null) => {
    const [preview, setPreview] = useState<string | null>(
        initialImage ? convertFileSrc(initialImage) : null
    );
    const [file, setFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [formResetKey, setFormResetKey] = useState(0);
    const [isLocked, setIsLocked] = useState(false);

    // обновляет превью при смене исходного изображения (например, при редактировании)
    useEffect(() => {
        if (initialImage) setPreview(convertFileSrc(initialImage));
        else setPreview(null);
    }, [initialImage]);

    // обработчик выбора файла
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0];
        if (!f) return;

        if (!f.type.startsWith("image/")) {
            alert("Можно выбрать только изображение (PNG, JPG, JPEG, WebP).");
            return;
        }

        setFile(f);

        const reader = new FileReader();
        reader.onload = () => {
            setPreview(reader.result as string);
        };
        reader.readAsDataURL(f);
    };

    // сброс состояния
    const reset = () => {
        setPreview(initialImage ? convertFileSrc(initialImage) : null);
        setFile(null);
        setFormResetKey((k) => k + 1);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    return {
        preview,
        file,
        fileInputRef,
        formResetKey,
        isLocked,
        setIsLocked,
        handleFileChange,
        reset,
    };
};
