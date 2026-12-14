export function usd(value) {
    const n = Number(value);
    if (Number.isNaN(n)) return '—';
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(n);
}

import { DEMO_TOKEN_SYMBOL } from '@demo/brand/demoBrand';

export function race(value, digits = 4) {
    const n = Number(value);
    if (Number.isNaN(n)) return '—';
    return `${new Intl.NumberFormat('en-US', {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
    }).format(n)} ${DEMO_TOKEN_SYMBOL}`;
}

export function pct(value) {
    const n = Number(value);
    if (Number.isNaN(n)) return '—';
    return `${n >= 0 ? '+' : ''}${n.toFixed(2)}%`;
}