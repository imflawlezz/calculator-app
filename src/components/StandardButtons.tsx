import React from 'react';
import { Button } from './Button';
import { RotateCcw, Delete } from 'lucide-react';

interface StandardButtonsProps {
    onClear: () => void;
    onDelete: () => void;
    onEquals: () => void;
}

export const StandardButtons: React.FC<StandardButtonsProps> = ({
                                                                    onClear,
                                                                    onDelete,
                                                                    onEquals,
                                                                }) => {
    return (
        <div className="grid grid-cols-3 gap-2 w-full">
            <Button
                label="Clear"
                onClick={onClear}
                variant="secondary"
                icon={<RotateCcw size={18} />}
            />
            <Button
                label="Delete"
                onClick={onDelete}
                variant="secondary"
                icon={<Delete size={18} />}
            />
            <Button
                label="="
                onClick={onEquals}
                variant="primary"
            />
        </div>
    );
};