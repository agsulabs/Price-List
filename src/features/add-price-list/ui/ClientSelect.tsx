import { useEffect } from "react";
import { useCustomerStore } from "@/entities/customer/model/store";
import { Customer } from "@/entities/customer";

interface Props {
    onSelect: (client: Customer) => void;
}

export const ClientSelect = ({ onSelect }: Props) => {
    const { customers, load } = useCustomerStore();

    useEffect(() => {
        void load();
    }, [load]);

    return (
        <div className="flex items-center justify-end gap-4">

            {/* Лейбл в нормальной типографике */}
            <span className="text-base font-semibold text-gray-900 leading-none">
                Выберите клиента:
            </span>

            {/* Кастомный селект */}
            <div className="relative w-[260px]">
                <select
                    className="
                        w-full appearance-none
                        rounded-lg border border-gray-300
                        bg-white px-3 py-2.5
                        text-gray-900 text-sm font-medium
                        shadow-sm
                        focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                        transition
                    "
                    onChange={(e) => {
                        const id = Number(e.target.value);
                        const client = customers.find((c) => c.id === id);
                        if (client) onSelect(client);
                    }}
                >
                    <option value="">— Не выбрано —</option>

                    {customers.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.name} — {c.city}
                        </option>
                    ))}
                </select>

                {/* Кастомная стрелка */}
                <div
                    className="
                        pointer-events-none
                        absolute inset-y-0 right-3
                        flex items-center
                        text-gray-500
                        text-xs
                    "
                >
                    ▼
                </div>
            </div>
        </div>
    );
};
