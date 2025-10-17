import React from 'react';

interface ButtonProps {
    label: string;
    onClick: () => void;
    type?: 'number' | 'operator' | 'function' | 'advanced' | 'action';
    variant?: 'default' | 'operator' | 'primary' | 'danger' | 'secondary';
    icon?: React.ReactNode;
    disabled?: boolean;
    className?: string;
}

export const Button: React.FC<ButtonProps> = ({
                                                  label,
                                                  onClick,
                                                  type = 'number',
                                                  variant = 'default',
                                                  icon,
                                                  disabled = false,
                                                  className = '',
                                              }) => {
    const baseStyles = 'w-full h-14 md:h-16 rounded-lg font-semibold text-lg transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2';

    const variantStyles = {
        default: 'bg-slate-700 hover:bg-slate-600 text-white shadow-lg',
        operator: 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg',
        primary: 'bg-blue-500 hover:bg-blue-400 text-white shadow-lg',
        danger: 'bg-red-600 hover:bg-red-500 text-white shadow-lg',
        secondary: 'bg-slate-600 hover:bg-slate-500 text-white shadow-lg',
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        >
            {icon}
            {label}
        </button>
    );
};