import { Customer } from "@/entities/customer";
import { convertFileSrc } from "@tauri-apps/api/core";

interface Props {
    client: Customer | null;
}

export const ClientPreview = ({ client }: Props) => {
    if (!client) {
        return <div className="text-gray-500">Клиент не выбран</div>;
    }

    return (
        <div className="flex items-start gap-6 p-4 rounded-xl bg-white">

            {/* ==== ФОТО ==== */}
            <div className="h-36 w-36 flex-shrink-0">
                <img
                    src={convertFileSrc(client.img)}
                    alt={client.name}
                    className="h-full w-full object-cover rounded-xl shadow-sm"
                />
            </div>

            {/* ==== ТЕКСТОВАЯ КОЛОНКА ==== */}
            <div className="h-36 flex flex-col justify-between py-1">

                {/* Имя */}
                <div className="text-lg font-semibold text-gray-900">
                    {client.name}
                </div>

                {/* Город */}
                <div className="text-gray-600 text-sm">
                    {client.city}
                </div>

                {/* Телефон */}
                <div className="text-gray-600 text-sm">
                    {client.phone}
                </div>

                {/* Email */}
                {client.email && (
                    <div className="text-gray-600 text-sm">
                        {client.email}
                    </div>
                )}

            </div>
        </div>
    );
};
