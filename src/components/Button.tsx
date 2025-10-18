import React from 'react';

interface ButtonProps {
    label: string;
    onClick: () => void;
    variant?: 'default' | 'operator' | 'action' | 'function' | 'danger' | 'util';
    className?: string;
}

const Button: React.FC<ButtonProps> = ({ label, onClick, variant = 'default', className = '' }) => {
    const base = 'py-4 rounded-xl font-medium transition-all flex items-center justify-center text-lg';
    const variants = {
        default: 'bg-slate-700 hover:bg-slate-600 text-white',
        operator: 'bg-blue-500/20 hover:bg-blue-500/30 text-blue-400',
        action: 'bg-green-500/20 hover:bg-green-500/30 text-green-400',
        function: 'bg-purple-500/20 hover:bg-purple-500/30 text-purple-400',
        danger: 'bg-red-500/20 hover:bg-red-500/30 text-red-400',
        util: 'bg-orange-500/20 hover:bg-orange-500/30 text-orange-400'
    };
    return (
        <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
            {label}
        </button>
    );
};

export default Button;
