import { useDemoToast } from '@demo/components/DemoToast';
import { memberStats } from '@demo/mock/data';
import { race, usd } from '@demo/lib/format';
import { useState } from 'react';

export default function Swap() {
    const toast = useDemoToast();
    const [amount, setAmount] = useState('500');
    const price = memberStats.racePriceUsd;
    const estimate = (Number(amount) || 0) / price;

    return (
        <div className="mx-auto max-w-lg space-y-6 pb-20 lg:pb-0">
            <h2 className="font-display text-2xl font-bold">Swap</h2>
            <p className="text-sm text-demo-muted">Trade USDT for DNET at the demo market price. No wallet signature.</p>
            <div className="glass-card space-y-4 p-6">
                <label className="block text-sm font-medium text-demo-muted">You pay (USDT)</label>
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-lg font-mono text-white"
                />
                <p className="text-sm text-demo-muted">
                    You receive ≈ <span className="font-mono text-cyan-300">{race(estimate, 2)}</span> @ {usd(price)}
                </p>
                <button type="button" className="btn-primary w-full" onClick={() => toast('Demo swap recorded — no blockchain tx.')}>
                    Execute swap (demo)
                </button>
            </div>
        </div>
    );
}