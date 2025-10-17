import React from 'react';
import { Button } from './Button';

interface NumericGridProps {
    onNumberClick: (num: string) => void;
    onOperatorClick: (op: string) => void;
    onDecimal: () => void;
    onPercent: () => void;
}

export const NumericGrid: React.FC<NumericGridProps> = ({
                                                            onNumberClick,
                                                            onOperatorClick,
                                                            onDecimal,
                                                            onPercent,
                                                        }) => {
    return (
        <div className="grid grid-cols-4 gap-2 w-full">
            {[7, 8, 9].map((num) => (
                <Button
                    key={num}
                    label={num.toString()}
                    onClick={() => onNumberClick(num.toString())}
                    type="number"
                    variant="default"
                />
            ))}
            <Button
                label="÷"
                onClick={() => onOperatorClick('/')}
                type="operator"
                variant="operator"
            />

            {[4, 5, 6].map((num) => (
                <Button
                    key={num}
                    label={num.toString()}
                    onClick={() => onNumberClick(num.toString())}
                    type="number"
                    variant="default"
                />
            ))}
            <Button
                label="×"
                onClick={() => onOperatorClick('*')}
                type="operator"
                variant="operator"
            />

            {[1, 2, 3].map((num) => (
                <Button
                    key={num}
                    label={num.toString()}
                    onClick={() => onNumberClick(num.toString())}
                    type="number"
                    variant="default"
                />
            ))}
            <Button
                label="−"
                onClick={() => onOperatorClick('-')}
                type="operator"
                variant="operator"
            />

            <Button
                label="0"
                onClick={() => onNumberClick('0')}
                type="number"
                variant="default"
                className="col-span-2"
            />
            <Button
                label="."
                onClick={onDecimal}
                type="function"
                variant="default"
            />
            <Button
                label="+"
                onClick={() => onOperatorClick('+')}
                type="operator"
                variant="operator"
            />
        </div>
    );
};