// app/providers/DatabaseProvider.tsx
import React, { useEffect } from 'react';
import { useAppStore } from '@/shared/store/useAppStore';
import { initDatabase } from '@/shared/api/base';
import { productApi } from '@/entities/product';
import { customerApi } from '@/entities/customer';
import {priceListApi} from "@/entities/price-list";
import {priceListItemApi} from "@/entities/price-list-item";

export const DatabaseProvider = ({ children }: { children: React.ReactNode }) => {
    const { dbReady, setDbReady } = useAppStore();
    // или useState, если не в сторе

    useEffect(() => {
        (async () => {
            try {
                await initDatabase();
                await productApi.initProductTable();
                await customerApi.initCustomerTable();
                await priceListApi.initPriceListTable()
                await priceListItemApi.initPriceListItemTable();
                setDbReady(true);
            } catch (err) {
                console.error('Ошибка:', err);
            }
        })();
    }, [setDbReady]);

    if (!dbReady) {
        return (
            <div className="flex h-screen items-center justify-center">
                <div className="text-lg">Загрузка базы данных...</div>
            </div>
        );
    }

    return <>{children}</>;  // ← ИСПОЛЬЗОВАНО!
};
