import React from 'react';

interface DisplayProps {
    prevValue: string;
    operation: string;
    display: string;
}

const Display: React.FC<DisplayProps> = ({ prevValue, operation, display }) => (
    <div className="bg-slate-800 rounded-2xl p-6 mb-6 shadow-2xl border border-slate-700/50">
        <div className="text-right">
            <p className="text-slate-400 text-sm h-5 min-h-[20px]">{operation ? `${prevValue} ${operation}` : ''}</p>
            <p className="text-5xl font-light text-white break-words leading-tight">{display}</p>
        </div>
    </div>
);

export default Display;
