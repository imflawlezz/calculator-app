export const toRadians = (deg: number): number => (deg * Math.PI) / 180;

export const factorial = (n: number): number => {
    if (n < 0) return NaN;
    if (n <= 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
};

export const performOperation = (prev: string, curr: string, op: string): string => {
    const p = parseFloat(prev);
    const c = parseFloat(curr);
    let result: number;

    switch (op) {
        case '+':
            result = p + c;
            break;
        case '-':
            result = p - c;
            break;
        case '×':
            result = p * c;
            break;
        case '÷':
            result = c === 0 ? NaN : p / c;
            break;
        case '^':
            result = Math.pow(p, c);
            break;
        case '%':
            result = p % c;
            break;
        default:
            result = c;
    }
    return isNaN(result) || result === Infinity ? 'Error' : result.toString();
};
