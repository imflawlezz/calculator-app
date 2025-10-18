'use client';
import { useEffect, useState } from 'react';
import { performOperation, factorial, toRadians } from '@/utils/mathUtils';

export const useCalculator = () => {
    const [display, setDisplay] = useState('0');
    const [prevValue, setPrevValue] = useState('');
    const [operation, setOperation] = useState('');
    const [advanced, setAdvanced] = useState(false);
    const [angleMode, setAngleMode] = useState<'deg' | 'rad'>('deg');

    const handleDigit = (digit: string) => {
        setDisplay((prev) => {
            if (prev === '0' && digit !== '.') return digit;
            if (digit === '.' && prev.includes('.')) return prev;
            return prev + digit;
        });
    };

    const handleOperator = (op: string) => {
        if (operation && prevValue) {
            const result = performOperation(prevValue, display, operation);
            setDisplay(result);
            setPrevValue(result);
        } else {
            setPrevValue(display);
        }
        setOperation(op);
        setDisplay('0');
    };

    const handleFunction = (func: string) => {
        const value = parseFloat(display);
        let result: number;

        switch (func) {
            case 'sin':
                result = Math.sin(angleMode === 'deg' ? toRadians(value) : value);
                break;
            case 'cos':
                result = Math.cos(angleMode === 'deg' ? toRadians(value) : value);
                break;
            case 'tan':
                result = Math.tan(angleMode === 'deg' ? toRadians(value) : value);
                break;
            case 'sqrt':
                result = Math.sqrt(value);
                break;
            case 'log':
                result = Math.log10(value);
                break;
            case 'ln':
                result = Math.log(value);
                break;
            case '1/x':
                result = 1 / value;
                break;
            case '!':
                result = factorial(Math.floor(value));
                break;
            default:
                result = value;
        }

        const formatted =
            result === Infinity || isNaN(result)
                ? 'Error'
                : result.toFixed(8).replace(/\.?0+$/, '');
        setDisplay(formatted);
    };

    const handleEquals = () => {
        if (operation && prevValue) {
            const result = performOperation(prevValue, display, operation);
            setDisplay(result);
            setPrevValue('');
            setOperation('');
        }
    };

    const handleClear = () => {
        setDisplay('0');
        setPrevValue('');
        setOperation('');
    };

    const handleBackspace = () => {
        setDisplay((prev) => (prev.length <= 1 ? '0' : prev.slice(0, -1)));
    };

    const handleToggleSign = () => {
        setDisplay((prev) => (prev.startsWith('-') ? prev.slice(1) : '-' + prev));
    };

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (/[0-9.]/.test(e.key)) handleDigit(e.key);
            else if (['+', '-', '*', '/'].includes(e.key)) {
                e.preventDefault();
                handleOperator(e.key === '*' ? '×' : e.key === '/' ? '÷' : e.key);
            } else if (['Enter', '='].includes(e.key)) {
                e.preventDefault();
                handleEquals();
            } else if (e.key === 'Backspace') {
                e.preventDefault();
                handleBackspace();
            } else if (e.key === 'Escape') {
                handleClear();
            }
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [display, operation, prevValue]);

    return {
        display,
        prevValue,
        operation,
        advanced,
        setAdvanced,
        angleMode,
        setAngleMode,
        handleDigit,
        handleOperator,
        handleFunction,
        handleEquals,
        handleClear,
        handleBackspace,
        handleToggleSign,
    };
};
