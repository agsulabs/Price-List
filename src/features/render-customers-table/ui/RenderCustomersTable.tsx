import { useCustomerStore } from "@/entities/customer";
import { useAppStore } from "@/shared/store/useAppStore.ts";
import { useEffect, useMemo, useState } from "react";
import { Input } from "@/shared/ui/input";
import {RenderCustomersTableRow} from "@/features/render-customers-table/ui/RenderCustomersTableRow.tsx";

export const RenderCustomersTable = () => {
    const { customers, isLoading, load, selectCustomer, remove } = useCustomerStore();
    const { setPage } = useAppStore();
    const [query, setQuery] = useState("");

    useEffect(() => {
        void load();
    }, [load]);

    const filtered = useMemo(() => {
        if (!query.trim()) return customers;
        const q = query.toLowerCase();
        return customers.filter((c) => c.name.toLowerCase().includes(q));
    }, [customers, query]);

    const handleEdit = (customer: any) => {
        selectCustomer(customer);
        setPage("editCustomer");
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-8 text-gray-500">
                Загрузка...
            </div>
        );
    }

    if (customers.length === 0) {
        return (
            <div className="flex items-center justify-center rounded-md border border-dashed border-gray-300 bg-gray-50 py-8 text-gray-500">
                Нет клиентов в базе
            </div>
        );
    }

    return (
        <div className="flex flex-col border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden">
            {/* Верхняя панель */}
                <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50/70 px-4 py-3">
                <h3 className="text-sm font-medium text-gray-700 tracking-tight">
                    Клиенты: {filtered.length}
                </h3>

                <Input
                    type="text"
                    placeholder="Поиск по названию..."
                    value={query}
                    onChange={(val) => setQuery(val)}
                />
            </div>

            {/* Заголовки таблицы */}
            <div
                className="grid grid-cols-[60px_100px_1fr_150px_180px_130px] items-center border-b border-gray-100 bg-gray-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                <div className="text-center">№</div>
                <div className="text-center">Фото</div>
                <div className="text-left pl-4">Имя</div>
                <div className="text-left pl-4">Город</div>
                <div className="text-center">Email</div>
                <div className="text-center">Телефон</div>
            </div>

            {/* Список клиентов */}
            <div className="divide-y divide-gray-100">
                {filtered.map((c, i) => (
                    <RenderCustomersTableRow
                        key={c.id}
                        index={i}
                        customer={c}
                        onEdit={handleEdit}
                        onDelete={remove}
                    />
                ))}
            </div>


            {filtered.length === 0 && (
                <div className="py-8 text-center text-gray-500 text-sm">
                    Ничего не найдено по запросу «{query}»
                </div>
            )}
        </div>
    );
};
