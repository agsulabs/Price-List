import { usePriceListStore } from "@/entities/price-list";
import {convertFileSrc} from "@tauri-apps/api/core";

export const ClientInfoSection = () => {
    const { selectedPriceList } = usePriceListStore();

    if (!selectedPriceList) return null;

    return (
        <div className="flex items-start gap-5">
            {/* Фото клиента — без рамки */}
            <img
                src={convertFileSrc(selectedPriceList.customerImage)}
                alt=""
                className="
                    h-32 w-32
                    rounded-xl shadow-sm
                    object-cover
                "
            />

            {/* Контейнер текста, по высоте фото */}
            <div className="h-32 flex flex-col justify-between py-1">

                {/* Верхний блок */}
                <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-gray-800">
                        {selectedPriceList.customerName}
                    </h3>

                    <div className="text-gray-600 text-sm">
                        Город: {selectedPriceList.customerCity}
                    </div>

                    <div className="text-gray-600 text-sm">
                        Телефон: {selectedPriceList.customerPhone}
                    </div>

                    {selectedPriceList.customerEmail && (
                        <div className="text-gray-600 text-sm">
                            Email: {selectedPriceList.customerEmail}
                        </div>
                    )}
                </div>

                {/* Нижний блок */}
                <div className="text-gray-500 text-xs">
                    Создан: {new Date(selectedPriceList.createdAt).toLocaleString()}
                </div>
            </div>
        </div>
    );
};
