import React, { useState } from "react";

export const useContextMenu = () => {
    const [menuPos, setMenuPos] = useState<{ x: number; y: number } | null>(null);

    const openMenu = (e: React.MouseEvent) => {
        e.preventDefault();
        setMenuPos({ x: e.clientX, y: e.clientY });
    };

    const closeMenu = () => setMenuPos(null);

    return { menuPos, openMenu, closeMenu };
};
