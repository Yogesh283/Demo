import { useMemo, useState } from 'react';
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    ComposedChart,
    Legend,
    Line,
    Pie,
    PieChart,
    ReferenceLine,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

function formatUsdShort(n) {
    const v = Number(n);
    if (Number.isNaN(v)) return '$0';
    return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: v < 1 ? 4 : 2 }).format(v);
}

function ChartShell({ title, subtitle, children, className = '' }) {
    return (
        <motionShell className={`race-glass relative overflow-hidden rounded-2xl border border-white/10 p-4 sm:p-5 ${className}`}>
            <div className="pointer-events-none absolute -right-10 top-0 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="relative mb-4">
                <h3 className="font-poppins text-base font-bold text-white sm:text-lg">{title}</h3>
                {subtitle ? <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p> : null}
            </div>
            <div className="relative h-[220px] w-full sm:h-[260px]">{children}</div>
        </motionShell>
    );
}

function motionShell({ className, children }) {
    return <div className={className}>{children}</div>;
}

const tooltipStyle = {
    contentStyle: {
        background: 'rgba(6, 11, 20, 0.92)',
        border: '1px solid rgba(34, 211, 238, 0.25)',
        borderRadius: '12px',
        fontSize: '12px',
    },
    labelStyle: { color: '#94a3b8' },
};

function aggregateWeekly(rows) {
    const chunks = [];
    const data = [...rows];
    while (data.length) {
        const slice = data.splice(0, 7);
        const total = slice.reduce((s, r) => s + (Number(r.total_usd) || 0), 0);
        chunks.push({
            label: slice.length ? slice[0].label : '—',
            total_usd: total,
        });
    }
    return chunks;
}

export function IncomeAnalyticsChart({ monthlySeries = [] }) {
    const [range, setRange] = useState('daily');
    const tabs = [
        { id: 'daily', label: 'Daily' },
        { id: 'weekly', label: 'Weekly' },
        { id: 'monthly', label: 'Monthly' },
        { id: 'yearly', label: 'Yearly' },
    ];

    const chartData = useMemo(() => {
        const rows = monthlySeries ?? [];
        if (range === 'weekly') return aggregateWeekly([...rows]);
        if (range === 'monthly') {
            const total = rows.reduce((s, r) => s + (Number(r.total_usd) || 0), 0);
            return [{ label: '30-day total', total_usd: total }];
        }
        if (range === 'yearly') {
            const total = rows.reduce((s, r) => s + (Number(r.total_usd) || 0), 0);
            return [{ label: 'Ledger window', total_usd: total }];
        }
        return rows.slice(-14);
    }, [monthlySeries, range]);

    const hasData = chartData.some((d) => Number(d.total_usd) > 0);

    return (
        <ChartShell title="Income analytics" subtitle="Credits from your ledger (last 30 days).">
            <div className="mb-3 flex flex-wrap gap-2">
                {tabs.map((t) => (
                    <button
                        key={t.id}
                        type="button"
                        onClick={() => setRange(t.id)}
                        className={`rounded-lg px-3 py-1 text-[11px] font-bold uppercase tracking-wide transition ${
                            range === t.id
                                ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/40'
                                : 'bg-white/5 text-slate-400 hover:text-slate-200'
                        }`}
                    >
                        {t.label}
                    </button>
                ))}
            </div>
            {!hasData ? (
                <p className="flex h-[180px] items-center justify-center text-sm text-slate-500">No income recorded in this window yet.</p>
            ) : (
                <ResponsiveContainer width="100%" height="92%">
                    <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                        <defs>
                            <linearGradient id="incomeArea" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.45} />
                                <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                        <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} width={48} tickFormatter={(v) => `$${v}`} />
                        <Tooltip formatter={(v) => formatUsdShort(v)} {...tooltipStyle} />
                        <Area type="monotone" dataKey="total_usd" stroke="#22d3ee" strokeWidth={2} fill="url(#incomeArea)" animationDuration={700} />
                    </AreaChart>
                </ResponsiveContainer>
            )}
        </ChartShell>
    );
}

export function RewardsBarChart({ planIncome = [] }) {
    const data = useMemo(
        () =>
            (planIncome ?? [])
                .map((p) => ({
                    name: p.short_label ?? p.label ?? p.key,
                    total: Number(p.amount_usd ?? 0),
                }))
                .filter((d) => d.name)
                .slice(0, 8),
        [planIncome],
    );

    return (
        <ChartShell title="Rewards by program" subtitle="Lifetime credited totals per income stream.">
            {data.length === 0 || data.every((d) => d.total <= 0) ? (
                <p className="flex h-full items-center justify-center text-sm text-slate-500">Rewards will appear after your first credits.</p>
            ) : (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 32 }}>
                        <CartesianGrid stroke="rgba(148,163,184,0.1)" vertical={false} />
                        <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} interval={0} angle={-22} textAnchor="end" height={50} />
                        <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
                        <Tooltip formatter={(v) => formatUsdShort(v)} {...tooltipStyle} />
                        <Bar dataKey="total" radius={[6, 6, 0, 0]} animationDuration={650}>
                            {data.map((_, i) => (
                                <Cell key={i} fill={['#22d3ee', '#818cf8', '#34d399', '#fbbf24', '#f472b6', '#38bdf8'][i % 6]} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            )}
        </ChartShell>
    );
}

export function IncomeDistributionDonut({ commissionBreakdown = [] }) {
    const data = useMemo(
        () =>
            (commissionBreakdown ?? [])
                .map((row) => ({
                    name: row.label,
                    value: Number(row.amount_usd) || 0,
                    color: row.color ?? '#38bdf8',
                }))
                .filter((d) => d.value > 0),
        [commissionBreakdown],
    );

    const total = data.reduce((s, d) => s + d.value, 0);

    return (
        <ChartShell title="Income distribution" subtitle="Share of lifetime credits by category.">
            {total <= 0 ? (
                <p className="flex h-full items-center justify-center text-sm text-slate-500">Distribution available after earnings post to your ledger.</p>
            ) : (
                <div className="flex h-full flex-col gap-3 sm:flex-row sm:items-center">
                    <motionShell className="h-[180px] flex-1 sm:h-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={data} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="82%" paddingAngle={2} animationDuration={700}>
                                    {data.map((entry) => (
                                        <Cell key={entry.name} fill={entry.color} stroke="rgba(6,11,20,0.8)" strokeWidth={2} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(v) => formatUsdShort(v)} {...tooltipStyle} />
                            </PieChart>
                        </ResponsiveContainer>
                    </motionShell>
                    <ul className="shrink-0 space-y-2 text-xs sm:w-36">
                        {data.map((d) => (
                            <li key={d.name} className="flex items-center justify-between gap-2 text-slate-300">
                                <span className="flex items-center gap-2">
                                    <span className="h-2 w-2 rounded-full" style={{ background: d.color }} />
                                    {d.name}
                                </span>
                                <span className="font-mono text-slate-400">{((d.value / total) * 100).toFixed(0)}%</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </ChartShell>
    );
}

export function RoiPerformanceChart({ monthlySeries = [], summary = {} }) {
    const [range, setRange] = useState('daily');
    const tabs = [
        { id: 'daily', label: 'Daily' },
        { id: 'weekly', label: 'Weekly' },
        { id: 'monthly', label: 'Monthly' },
        { id: 'yearly', label: 'Yearly' },
    ];

    const principal = Number(summary.principal_invested_usd) || 0;
    const roiPaid = Number(summary.roi_paid_usd) || 0;
    const totalEarned = Number(summary.total_income_usd) || 0;
    const avgRoiPct = principal > 0 ? (roiPaid / principal) * 100 : null;

    const chartData = useMemo(() => {
        let rows = [...(monthlySeries ?? [])].map((r) => ({
            label: r.label,
            earnings: Number(r.total_usd) || 0,
        }));

        if (range === 'weekly') {
            const chunks = [];
            while (rows.length) {
                const slice = rows.splice(0, 7);
                chunks.push({
                    label: slice[0]?.label ?? '—',
                    earnings: slice.reduce((s, x) => s + x.earnings, 0),
                });
            }
            rows = chunks;
        } else if (range === 'monthly' || range === 'yearly') {
            const sum = rows.reduce((s, x) => s + x.earnings, 0);
            rows = [{ label: range === 'monthly' ? '30 days' : 'Window', earnings: sum }];
        } else {
            rows = rows.slice(-14);
        }

        let cumulative = 0;
        return rows.map((row) => {
            cumulative += row.earnings;
            const roiPct = principal > 0 ? (cumulative / principal) * 100 : 0;
            return { ...row, cumulative, roiPct };
        });
    }, [monthlySeries, range, principal]);

    const hasData = chartData.some((d) => d.earnings > 0 || d.cumulative > 0);

    return (
        <ChartShell
            title="ROI performance"
            subtitle="Earnings from your ledger vs invested principal (30-day history on chart)."
        >
            <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                    { k: 'Total ROI', v: formatUsdShort(roiPaid) },
                    { k: 'Avg ROI', v: avgRoiPct != null ? `${avgRoiPct.toFixed(2)}%` : '—' },
                    { k: 'Total earnings', v: formatUsdShort(totalEarned) },
                    { k: 'Invested', v: formatUsdShort(principal) },
                ].map((m) => (
                    <div key={m.k} className="rounded-xl border border-violet-400/20 bg-violet-500/[0.06] px-2.5 py-2">
                        <p className="text-[9px] font-bold uppercase tracking-wide text-violet-300/80">{m.k}</p>
                        <p className="mt-0.5 font-mono text-sm font-bold text-white">{m.v}</p>
                    </div>
                ))}
            </div>
            <div className="mb-3 flex flex-wrap gap-2">
                {tabs.map((t) => (
                    <button
                        key={t.id}
                        type="button"
                        onClick={() => setRange(t.id)}
                        className={`rounded-lg px-3 py-1 text-[11px] font-bold uppercase tracking-wide transition ${
                            range === t.id
                                ? 'bg-violet-500/25 text-violet-100 ring-1 ring-violet-400/45'
                                : 'bg-white/5 text-slate-400 hover:text-slate-200'
                        }`}
                    >
                        {t.label}
                    </button>
                ))}
            </div>
            {!hasData ? (
                <p className="flex h-[200px] items-center justify-center text-sm text-slate-500">No ROI earnings in this period yet.</p>
            ) : (
                <ResponsiveContainer width="100%" height={240}>
                    <ComposedChart data={chartData} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                        <defs>
                            <linearGradient id="roiEarnArea" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#34d399" stopOpacity={0.45} />
                                <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                        <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                        <YAxis yAxisId="usd" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
                        <YAxis yAxisId="pct" orientation="right" tick={{ fill: '#a78bfa', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
                        <Tooltip formatter={(v, name) => (name === 'roiPct' ? `${Number(v).toFixed(2)}%` : formatUsdShort(v))} {...tooltipStyle} />
                        <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
                        {principal > 0 ? (
                            <ReferenceLine yAxisId="usd" y={principal} stroke="#64748b" strokeDasharray="4 4" label={{ value: 'Principal', fill: '#64748b', fontSize: 10 }} />
                        ) : null}
                        <Area yAxisId="usd" type="monotone" dataKey="cumulative" name="Cumulative earnings" stroke="#22d3ee" fill="url(#roiEarnArea)" strokeWidth={2} animationDuration={700} />
                        <Bar yAxisId="usd" dataKey="earnings" name="Period earnings" barSize={14} radius={[4, 4, 0, 0]} animationDuration={650}>
                            {chartData.map((entry, i) => (
                                <Cell key={i} fill={entry.earnings >= 0 ? '#34d399' : '#f87171'} />
                            ))}
                        </Bar>
                        <Line yAxisId="pct" type="monotone" dataKey="roiPct" name="ROI %" stroke="#a78bfa" strokeWidth={2} dot={false} animationDuration={700} />
                    </ComposedChart>
                </ResponsiveContainer>
            )}
        </ChartShell>
    );
}

export function ProfitLossChart({ monthlySeries = [] }) {
    const data = useMemo(() => (monthlySeries ?? []).slice(-14).map((r) => ({
        label: r.label,
        pnl: Number(r.total_usd) || 0,
    })), [monthlySeries]);

    const has = data.some((d) => d.pnl !== 0);

    return (
        <ChartShell title="Profit & loss" subtitle="Daily net credits from your ledger (last 14 days).">
            {!has ? (
                <p className="flex h-full items-center justify-center text-sm text-slate-500">No P&amp;L data yet.</p>
            ) : (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                        <CartesianGrid stroke="rgba(148,163,184,0.1)" vertical={false} />
                        <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
                        <Tooltip formatter={(v) => formatUsdShort(v)} {...tooltipStyle} />
                        <Bar dataKey="pnl" radius={[4, 4, 0, 0]} animationDuration={650}>
                            {data.map((entry, i) => (
                                <Cell key={i} fill={entry.pnl >= 0 ? '#34d399' : '#ef4444'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            )}
        </ChartShell>
    );
}

export function PlanIncomeDonut({ planIncome = [] }) {
    const data = useMemo(
        () =>
            (planIncome ?? [])
                .map((p) => ({
                    name: p.short_label ?? p.label ?? p.key,
                    value: Number(p.amount_usd ?? 0),
                    color: p.color ?? '#818cf8',
                }))
                .filter((d) => d.value > 0),
        [planIncome],
    );
    const total = data.reduce((s, d) => s + d.value, 0);

    return (
        <ChartShell title="Investment distribution" subtitle="Lifetime rewards allocated by income program.">
            {total <= 0 ? (
                <p className="flex h-full items-center justify-center text-sm text-slate-500">Allocation appears after plan rewards post.</p>
            ) : (
                <div className="flex h-full flex-col gap-3 sm:flex-row sm:items-center">
                    <motionShell className="h-[180px] flex-1 sm:h-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={data} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="82%" paddingAngle={2} animationDuration={700}>
                                    {data.map((entry) => (
                                        <Cell key={entry.name} fill={entry.color} stroke="rgba(6,11,20,0.8)" strokeWidth={2} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(v) => formatUsdShort(v)} {...tooltipStyle} />
                            </PieChart>
                        </ResponsiveContainer>
                    </motionShell>
                    <ul className="shrink-0 space-y-2 text-xs sm:w-40">
                        {data.map((d) => (
                            <li key={d.name} className="flex items-center justify-between gap-2 text-slate-300">
                                <span className="flex min-w-0 items-center gap-2">
                                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: d.color }} />
                                    <span className="truncate">{d.name}</span>
                                </span>
                                <span className="font-mono text-slate-400">{((d.value / total) * 100).toFixed(0)}%</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </ChartShell>
    );
}

export function TeamGrowthChart({ teamSeries = [] }) {
    const data = teamSeries?.slice(-14) ?? [];
    const has = data.some((d) => Number(d.joins) > 0);

    return (
        <ChartShell title="Team growth" subtitle="New members joining your network (daily).">
            {!has ? (
                <p className="flex h-full items-center justify-center text-sm text-slate-500">No team joins in the last 30 days.</p>
            ) : (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                        <CartesianGrid stroke="rgba(148,163,184,0.1)" vertical={false} />
                        <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                        <YAxis allowDecimals={false} tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                        <Tooltip {...tooltipStyle} />
                        <Bar dataKey="joins" fill="#a78bfa" radius={[4, 4, 0, 0]} animationDuration={650} />
                    </BarChart>
                </ResponsiveContainer>
            )}
        </ChartShell>
    );
}