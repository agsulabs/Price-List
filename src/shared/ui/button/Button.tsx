import React from "react";

type Props = {
    children: React.ReactNode;
    onClick?: () => void;
    type?: "button" | "submit" | "reset"; // ← добавлено
    variant?: "primary" | "danger" | "ghost";
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    className?: string;
};

export const Button = ({
                           children,
                           onClick,
                           type = "button",
                           variant = "primary",
                           size = "md",
                           disabled,
                           className = "",
                       }: Props) => {
    const base = "font-medium rounded transition";
    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700",
        danger: "bg-red-600 text-white hover:bg-red-700",
        ghost: "border border-gray-300 hover:bg-gray-100",
    };
    const sizes = {
        sm: "px-2 py-1 text-sm",
        md: "px-4 py-2",
        lg: "px-6 py-3 text-lg",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${base} ${variants[variant]} ${sizes[size]} disabled:opacity-50 ${className}`}
        >
            {children}
        </button>
    );
};
