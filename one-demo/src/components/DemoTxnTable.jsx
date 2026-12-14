import { usd } from '@demo/lib/format';

export default function DemoTxnTable({ rows }) {
    return (
        <div className="demo-txn-table race-glass overflow-hidden rounded-2xl border border-white/10 shadow-sm backdrop-blur-md">
            <table className="min-w-full text-left text-sm">
                <thead className="bg-white/[0.04] text-[0.65rem] font-bold uppercase tracking-wider text-slate-400">
                    <tr>
                        <th className="px-4 py-3">Reference</th>
                        <th className="px-4 py-3">Detail</th>
                        <th className="px-4 py-3">Source</th>
                        <th className="px-4 py-3 text-right">Amount</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Date</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((r) => (
                        <tr key={r.id} className="demo-txn-row border-t border-white/[0.06]">
                            <td className="px-4 py-3 font-mono text-xs text-slate-400">{r.id}</td>
                            <td className="px-4 py-3 text-slate-200">{r.description}</td>
                            <td className="px-4 py-3 text-xs text-slate-500">{r.from}</td>
                            <td className="px-4 py-3 text-right font-mono font-bold text-emerald-400">+{usd(r.amount)}</td>
                            <td className="px-4 py-3">
                                <span
                                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                        r.status === 'Pending'
                                            ? 'bg-amber-500/20 text-amber-200'
                                            : 'bg-emerald-500/20 text-emerald-200'
                                    }`}
                                >
                                    {r.status}
                                </span>
                            </td>
                            <td className="px-4 py-3 text-xs text-slate-500">{r.at}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}