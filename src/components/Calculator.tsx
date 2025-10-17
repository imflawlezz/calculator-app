import React, { useState, useEffect } from 'react';
import { Display } from './Display';
import { NumericGrid } from './NumericGrid';
import { StandardButtons } from './StandardButtons';
import { AdvancedPanel } from './AdvancedPanel';
import { performCalculation, calculateAdvanced } from '@/utils/calculations';

interface CalculatorState {
    display: string;
    previousValue: string;
    operator: string | null;
    waitingForNewValue: boolean;
}

export const Calculator: React.FC = () => {
    const [state, setState] = useState<CalculatorState>({
        display: '0',
        previousValue: '',
        operator: null,
        waitingForNewValue: false,
    });

    const [advancedOpen, setAdvancedOpen] = useState(false);

    const handleNumberClick = (num: string) => {
        setState((prev) => ({
            ...prev,
            display:
                prev.waitingForNewValue || prev.display === '0'
                    ? num
                    : prev.display + num,
            waitingForNewValue: false,
        }));
    };

    const handleDecimal = () => {
        setState((prev) => {
            if (prev.waitingForNewValue) {
                return { ...prev, display: '0.', waitingForNewValue: false };
            }
            return prev.display.includes('.')
                ? prev
                : { ...prev, display: prev.display + '.' };
        });
    };

    const handleOperator = (newOperator: string) => {
        const currentValue = parseFloat(state.display);

        if (state.operator && !state.waitingForNewValue) {
            const result = performCalculation(
                parseFloat(state.previousValue),
                currentValue,
                state.operator
            );
            setState({
                display: result.toString(),
                previousValue: result.toString(),
                operator: newOperator,
                waitingForNewValue: true,
            });
        } else {
            setState({
                display: state.display,
                previousValue: state.display,
                operator: newOperator,
                waitingForNewValue: true,
            });
        }
    };

    const handlePercent = () => {
        const current = parseFloat(state.display);
        const result = current / 100;
        setState((prev) => ({
            ...prev,
            display: result.toString(),
        }));
    };

    const handleEquals = () => {
        if (!state.operator || state.waitingForNewValue) return;

        const result = performCalculation(
            parseFloat(state.previousValue),
            parseFloat(state.display),
            state.operator
        );

        setState({
            display: result.toString(),
            previousValue: '',
            operator: null,
            waitingForNewValue: true,
        });
    };

    const handleClear = () => {
        setState({
            display: '0',
            previousValue: '',
            operator: null,
            waitingForNewValue: false,
        });
    };

    const handleDelete = () => {
        setState((prev) => ({
            ...prev,
            display:
                prev.display.length <= 1 ? '0' : prev.display.slice(0, -1),
        }));
    };

    const handleAdvanced = (func: string) => {
        const currentValue = parseFloat(state.display);
        const result = calculateAdvanced(func, currentValue);
        setState((prev) => ({
            ...prev,
            display: result,
            waitingForNewValue: true,
        }));
    };

    // Keyboard support
    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            const key = e.key;

            if (/^\d$/.test(key)) {
                handleNumberClick(key);
            } else if (key === '.') {
                e.preventDefault();
                handleDecimal();
            } else if (key === '+' || key === '-') {
                e.preventDefault();
                handleOperator(key);
            } else if (key === '*') {
                e.preventDefault();
                handleOperator('*');
            } else if (key === '/' || key === ':') {
                e.preventDefault();
                handleOperator('/');
            } else if (key === '%') {
                e.preventDefault();
                handlePercent();
            } else if (key === 'Enter' || key === '=') {
                e.preventDefault();
                handleEquals();
            } else if (key === 'Backspace') {
                e.preventDefault();
                handleDelete();
            } else if (key.toLowerCase() === 'c') {
                e.preventDefault();
                handleClear();
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [state]);

    return (
        <div className="w-full max-w-md mx-auto p-4 md:p-6">
            <Display
                value={state.display}
                previousValue={state.previousValue}
                operator={state.operator}
            />

            <div className="flex flex-col-reverse md:flex-row gap-4 md:gap-6">
                {/* Main calculator section */}
                <div className="flex-1 flex flex-col gap-4">
                    <NumericGrid
                        onNumberClick={handleNumberClick}
                        onOperatorClick={handleOperator}
                        onDecimal={handleDecimal}
                        onPercent={handlePercent}
                    />
                    <StandardButtons
                        onClear={handleClear}
                        onDelete={handleDelete}
                        onEquals={handleEquals}
                    />
                </div>

                {/* Advanced panel - side on desktop, top on mobile */}
                <div className="w-full md:w-auto md:min-w-[180px]">
                    <AdvancedPanel
                        isOpen={advancedOpen}
                        onToggle={() => setAdvancedOpen(!advancedOpen)}
                        onAdvancedClick={handleAdvanced}
                    />
                </div>
            </div>
        </div>
    );
};