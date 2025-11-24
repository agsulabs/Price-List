// shared/ui/ContextMenu.tsx
import { createPortal } from "react-dom";

type MenuItem = {
    label: string;
    onClick: () => void;
    danger?: boolean;
};

type Props = {
    items: MenuItem[];
    position: { x: number; y: number };
    onClose: () => void;
};

export const ContextMenu = ({ items, position, onClose }: Props) => {
    const menu = (
        <>
            {/* overlay для закрытия */}
            <div
                className="fixed inset-0 z-40"
                onClick={onClose}
                onContextMenu={(e) => {
                    e.preventDefault();
                    onClose();
                }}
            />
            <div
                className="fixed z-50 min-w-[160px] rounded border border-gray-200 bg-white shadow-lg"
                style={{ top: position.y, left: position.x }}
            >
                {items.map((item, i) => (
                    <button
                        key={i}
                        onClick={() => {
                            item.onClick();
                            onClose();
                        }}
                        className={`block w-full px-4 py-2 text-left text-sm transition-colors hover:bg-gray-100 ${
                            item.danger ? "text-red-600" : "text-gray-800"
                        }`}
                    >
                        {item.label}
                    </button>
                ))}
            </div>
        </>
    );

    return createPortal(menu, document.body);
};
