import React from 'react';
import { Button } from './Button';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface AdvancedPanelProps {
    isOpen: boolean;
    onToggle: () => void;
    onAdvancedClick: (func: string) => void;
}

export const AdvancedPanel: React.FC<AdvancedPanelProps> = ({
                                                                isOpen,
                                                                onToggle,
                                                                onAdvancedClick,
                                                            }) => {
    const advancedFunctions = [
        { label: 'sin', value: 'sin' },
        { label: 'cos', value: 'cos' },
        { label: 'tan', value: 'tan' },
        { label: '√', value: 'sqrt' },
        { label: 'x²', value: 'pow2' },
        { label: 'x³', value: 'pow3' },
        { label: 'log', value: 'log' },
        { label: 'ln', value: 'ln' },
        { label: 'n!', value: 'factorial' },
        { label: 'π', value: 'pi' },
        { label: 'e', value: 'e' },
    ];

    return (
        <div className="w-full">
            <button
                onClick={onToggle}
                className="w-full py-3 px-4 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 mb-4"
            >
                {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                Advanced Functions
            </button>

            {isOpen && (
                <div className="grid grid-cols-4 md:grid-cols-3 gap-2 w-full animate-in fade-in slide-in-from-top-2 duration-300">
                    {advancedFunctions.map((func) => (
                        <Button
                            key={func.value}
                            label={func.label}
                            onClick={() => onAdvancedClick(func.value)}
                            type="advanced"
                            variant="secondary"
                        />
                    ))}
                </div>
            )}
        </div>
    );
};