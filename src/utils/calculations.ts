const factorial = (n: number): number => {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
};

const toRadians = (degrees: number): number => (degrees * Math.PI) / 180;
const toDegrees = (radians: number): number => (radians * 180) / Math.PI;

export const calculateAdvanced = (func: string, value: number): string => {
    const numValue = parseFloat(value.toString());

    try {
        switch (func) {
            case 'sin':
                return (Math.sin(toRadians(numValue))).toFixed(10).replace(/\.?0+$/, '');
            case 'cos':
                return (Math.cos(toRadians(numValue))).toFixed(10).replace(/\.?0+$/, '');
            case 'tan':
                return (Math.tan(toRadians(numValue))).toFixed(10).replace(/\.?0+$/, '');
            case 'sqrt':
                return Math.sqrt(numValue).toFixed(10).replace(/\.?0+$/, '');
            case 'pow2':
                return (numValue * numValue).toFixed(10).replace(/\.?0+$/, '');
            case 'pow3':
                return (numValue * numValue * numValue).toFixed(10).replace(/\.?0+$/, '');
            case 'factorial':
                return factorial(Math.floor(numValue)).toString();
            case 'log':
                return Math.log10(numValue).toFixed(10).replace(/\.?0+$/, '');
            case 'ln':
                return Math.log(numValue).toFixed(10).replace(/\.?0+$/, '');
            case 'pi':
                return Math.PI.toString();
            case 'e':
                return Math.E.toString();
            default:
                return value.toString();
        }
    } catch {
        return 'Error';
    }
};

export const performCalculation = (prev: number, current: number, op: string): number => {
    switch (op) {
        case '+':
            return prev + current;
        case '-':
            return prev - current;
        case '*':
            return prev * current;
        case '/':
            return current === 0 ? NaN : prev / current;
        case '%':
            return prev % current;
        default:
            return current;
    }
};