import React from 'react';

interface ModeToggleProps {
    angleMode: 'deg' | 'rad';
    setAngleMode: (mode: 'deg' | 'rad') => void;
}

const ModeToggle: React.FC<ModeToggleProps> = ({ angleMode, setAngleMode }) => (
    <div className="flex gap-2 mb-4">
        {['deg', 'rad'].map((mode) => (
            <button
                key={mode}
                onClick={() => setAngleMode(mode as 'deg' | 'rad')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    angleMode === mode ? 'bg-cyan-300/60 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
            >
                {mode.toUpperCase()}
            </button>
        ))}
    </div>
);

export default ModeToggle;
