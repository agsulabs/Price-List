import React from "react";

type Props = {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    type?: "text" | "number" | "decimal" | "integer";
    disabled?: boolean;
    step?: string | number;
    className?: string;
};

export const Input = ({
                          value,
                          onChange,
                          placeholder,
                          type = "text",
                          disabled,
                          step,
                          className = "",
                      }: Props & { className?: string }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let input = e.target.value;

        if (type === "decimal") {
            input = input.replace(",", ".");
            if (!/^(\d+(\.\d*)?)?$/.test(input)) return;
            if (/^0\d+/.test(input)) input = input.replace(/^0+/, "");
            if (input.startsWith(".")) input = "0" + input;
        }

        if (type === "integer") {
            if (!/^\d*$/.test(input)) return;
            if (/^0\d+/.test(input)) input = input.replace(/^0+/, "");
        }

        onChange(input);
    };

    return (
        <input
            type={type === "decimal" || type === "integer" ? "text" : type}
            inputMode={
                type === "decimal" || type === "integer" ? "numeric" : undefined
            }
            step={step}
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            className={`
                border rounded px-3 py-2
                focus:outline-none focus:ring-2 focus:ring-blue-500
                disabled:bg-gray-100
                [appearance:textfield]
                [&::-webkit-outer-spin-button]:appearance-none
                [&::-webkit-inner-spin-button]:appearance-none
                ${className}
            `}
        />
    );
};
