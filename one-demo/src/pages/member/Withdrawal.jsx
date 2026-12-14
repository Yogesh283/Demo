import { useDemoToast } from '@demo/components/DemoToast';
import { memberStats } from '@demo/mock/data';
import { usd } from '@demo/lib/format';
import { useState } from 'react';

export default function Withdrawal() {
    const toast = useDemoToast();
    const [amount, setAmount] = useState('100');
    const gross = Number(amount) || 0;
    const fee = gross * 0.1;
    const net = gross - fee;

    return (
        <div className="mx-auto max-w-lg space-y-6 pb-20 lg:pb-0">
            <h2 className="font-display text-2xl font-bold">Withdrawal</h2>
            <p className="text-sm text-demo-muted">Available: {usd(memberStats.balanceUsd)}</p>
            <div className="glass-card space-y-4 p-6">
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 font-mono"
                />
                <dl className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <dt className="text-demo-muted">Team fee (10%)</dt>
                        <dd>{usd(fee)}</dd>
                    </div>
                    <div className="flex justify-between font-semibold">
                        <dt>Net (demo)</dt>
                        <dd className="text-emerald-300">{usd(net)}</dd>
                    </div>
                </dl>
                <button type="button" className="btn-primary w-full" onClick={() => toast('Withdrawal submitted — pending admin (demo).')}>
                    Submit withdrawal
                </button>
            </div>
        </div>
    );
}