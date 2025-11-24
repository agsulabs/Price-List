// widgets/Header/ui/Header.tsx
import { useAppStore } from '@/shared/store/useAppStore';

export const Header = () => {
    const { setPage } = useAppStore();

    const navItems = [
        ['products', 'Товары'],
        ['priceLists', 'Прайсы'],
        ['customers', 'Клиенты'],
        ['settings', 'Настройки'],
        ['about', 'О нас'],
    ];

    return (
        <header className="sticky top-0 z-10 border-b border-gray-200 bg-white shadow-sm">
            <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-2 sm:px-4 py-3">
                <h1 className="text-lg font-semibold tracking-tight text-blue-600">
                    Price&nbsp;List
                </h1>
                <div className="flex gap-2">
                    {navItems.map(([key, label]) => (
                        <button
                            key={key}
                            onClick={() => setPage(key as any)}
                            className="rounded-md px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </nav>
        </header>
    );
};
