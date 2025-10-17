import React from 'react';

interface DisplayProps {
    value: string;
    previousValue?: string;
    operator?: string | null;
}

export const Display: React.FC<DisplayProps> = ({
                                                    value,
                                                    previousValue,
                                                    operator
                                                }) => {
    return (
        <div className="w-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 mb-6 shadow-2xl border border-slate-700">
            <div className="text-sm text-slate-400 h-6 mb-2 font-medium">
                {previousValue && operator ? `${previousValue} ${operator}` : '\u00A0'}
            </div>
            <div className="text-5xl md:text-6xl font-bold text-white break-words overflow-hidden text-right tracking-tight">
                {value || '0'}
            </div>
        </div>
    );
};