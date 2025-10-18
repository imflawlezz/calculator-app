'use client';
import React from 'react';
import Button from './Button';
import Display from './Display';
import ModeToggle from './ModeToggle';
import { useCalculator } from '@/hooks/useCalculator';
import { Pi } from 'lucide-react';
import Link from "next/link";

const Calculator= () => {
    const calc = useCalculator();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
            <div className="w-full max-w-md">

                <div className="flex items-center justify-between mb-6">
                    <span className="text-xl font-light text-white tracking-tight">Calculator App by <Link href="https://github.com/imflawlezz" className="italic font-light text-purple-300">imflawlezz</Link></span>
                    <button
                        onClick={() => calc.setAdvanced(!calc.advanced)}
                        className={`p-2 rounded-lg transition-all ${
                            calc.advanced ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-700/50 text-slate-400 hover:bg-slate-600/50'
                        }`}
                        title="Toggle Advanced Mode"
                    >
                        <Pi/>
                    </button>
                </div>

                <Display prevValue={calc.prevValue} operation={calc.operation} display={calc.display} />

                {calc.advanced && <ModeToggle angleMode={calc.angleMode} setAngleMode={calc.setAngleMode} />}

                <div className="grid grid-cols-4 gap-3 mb-4">
                    <Button label="Clear" onClick={calc.handleClear} variant="danger" className="col-span-2" />
                    <Button label="⌫" onClick={calc.handleBackspace} variant="util" />
                    <Button label="%" onClick={() => calc.handleOperator('%')} variant="operator" />
                    {[7, 8, 9].map((n) => <Button key={n} label={n.toString()} onClick={() => calc.handleDigit(n.toString())} />)}
                    <Button label="÷" onClick={() => calc.handleOperator('÷')} variant="operator" />
                    {[4, 5, 6].map((n) => <Button key={n} label={n.toString()} onClick={() => calc.handleDigit(n.toString())} />)}
                    <Button label="×" onClick={() => calc.handleOperator('×')} variant="operator" />
                    {[1, 2, 3].map((n) => <Button key={n} label={n.toString()} onClick={() => calc.handleDigit(n.toString())} />)}
                    <Button label="-" onClick={() => calc.handleOperator('-')} variant="operator" />
                    <Button label="0" onClick={() => calc.handleDigit('0')} className="col-span-2" />
                    <Button label="." onClick={() => calc.handleDigit('.')} />
                    <Button label="+" onClick={() => calc.handleOperator('+')} variant="operator" />
                    <Button label="=" onClick={calc.handleEquals} variant="action" className="col-span-4" />

                </div>

                {calc.advanced && (
                    <div className="grid grid-cols-4 gap-3 pb-4 border-t border-slate-700/50 pt-4">
                        {['sin', 'cos', 'tan', 'log', 'ln', 'sqrt', '1/x', '!', '+/-'].map((f) => (
                            <Button
                                key={f}
                                label={f === 'sqrt' ? '√' : f}
                                onClick={() => (f === '+/-' ? calc.handleToggleSign() : calc.handleFunction(f))}
                                variant={f === '+/-' ? 'default' : 'function'}
                            />
                        ))}
                        <Button label="π" onClick={() => calc.handleDigit(Math.PI.toString())} />
                        <Button label="e" onClick={() => calc.handleDigit(Math.E.toString())} />
                    </div>
                )}

                <div className="text-center text-slate-500 text-xs pt-2">
                    Keyboard: 0–9, +, -, *, /, Enter, Backspace, Esc
                </div>
            </div>
        </div>
    );
};

export default Calculator;
