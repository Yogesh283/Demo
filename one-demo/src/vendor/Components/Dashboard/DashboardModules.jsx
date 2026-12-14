import BrandMark from '@/Components/BrandMark';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    DashboardSparkline,
    Icon3DCoins,
    Icon3DGift,
    Icon3DProfit,
    Icon3DRocket,
    Icon3DStake,
    Icon3DTarget,
    Icon3DTeam,
    Icon3DTrophy,
    Icon3DWallet,
} from '@/Components/Dashboard/DashboardVisuals';

export function DashboardWelcomeHeader({ displayName, memberCode, activation }) {
    const initials = (displayName || 'M')
        .split(/\s+/)
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    return (
        <motion.header
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rx-dash-hero race-glass relative overflow-hidden rounded-2xl border border-cyan-400/25 p-4 sm:p-6"
        >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-blue-600/15 via-transparent to-emerald-500/10" />
            <div className="pointer-events-none absolute -right-20 top-0 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />
            <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-3 sm:gap-4">
                    <BrandMark className="shrink-0 [&_img]:h-10 [&_img]:w-10 sm:[&_img]:h-12 sm:[&_img]:w-12" />
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300/90">RACE Network · Dashboard overview</p>
                        <h1 className="font-poppins text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Welcome Back, Investor</h1>
                        <p className="mt-1 text-sm text-slate-400">Track your portfolio, ROI and investment performance.</p>
                        {memberCode ? (
                            <p className="mt-2 font-mono text-xs text-slate-500">
                                Member <span className="text-cyan-300">{memberCode}</span>
                            </p>
                        ) : null}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-200">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        {activation?.member_status_label ?? 'Account'}
                    </span>
                    <Link
                        href={route('swap')}
                        className="hidden rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3 py-2 text-[11px] font-bold text-cyan-200 transition hover:bg-cyan-500/20 sm:inline-flex"
                    >
                        Market overview →
                    </Link>
                    <Link
                        href={route('about')}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/30 hover:text-white"
                        aria-label="Notifications and support"
                    >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
                        </svg>
                    </Link>
                    <Link
                        href={route('profile.edit')}
                        className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-3 transition hover:border-violet-400/35"
                    >
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 text-xs font-bold text-white">
                            {initials}
                        </span>
                        <span className="hidden max-w-[8rem] truncate text-sm font-semibold text-white sm:inline">{displayName}</span>
                    </Link>
                </div>
            </div>
        </motion.header>
    );
}

const quickActions = [
    { label: 'Deposit', route: 'deposit', Icon: Icon3DWallet },
    { label: 'Withdraw', route: 'withdrawal', Icon: Icon3DProfit },
    { label: 'Start Investment', route: 'investment', Icon: Icon3DStake },
    { label: 'View Portfolio', route: 'wallet', Icon: Icon3DCoins },
    { label: 'View Rewards', route: 'rewards', Icon: Icon3DTrophy },
    { label: 'Transaction History', route: 'transactions', Icon: Icon3DRocket },
];

export function DashboardQuickActions() {
    return (
        <section className="rx-dash-panel race-glass rounded-2xl border border-white/10 p-4 sm:p-5">
            <h2 className="font-poppins text-lg font-bold text-white">Quick actions</h2>
            <p className="mt-0.5 text-xs text-slate-400">Deposit, trade, stake and review your book.</p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {quickActions.map(({ label, route: r, Icon }, i) => (
                    <motion.div key={label} whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 380, damping: 22 }}>
                        <Link
                            href={route(r)}
                            className="group flex h-full flex-col items-center gap-2 rounded-xl border border-white/10 bg-[#0a1020]/50 p-3 text-center transition hover:border-cyan-400/35 hover:bg-cyan-500/5"
                        >
                            <Icon />
                            <span className="text-[11px] font-bold leading-tight text-slate-200 group-hover:text-white sm:text-xs">{label}</span>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

function MetricPill({ label, value }) {
    return (
        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">{label}</p>
            <p className="mt-1 font-mono text-sm font-bold text-white sm:text-base">{value}</p>
        </div>
    );
}

function RoiRing({ pct }) {
    const p = Math.min(100, Math.max(0, pct));
    const r = 36;
    const c = 2 * Math.PI * r;
    const offset = c - (p / 100) * c;
    return (
        <svg viewBox="0 0 96 96" className="h-20 w-20 shrink-0" aria-hidden>
            <circle cx="48" cy="48" r={r} fill="none" stroke="rgba(148,163,184,0.2)" strokeWidth="8" />
            <circle
                cx="48"
                cy="48"
                r={r}
                fill="none"
                stroke="url(#roiRingGrad)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={offset}
                transform="rotate(-90 48 48)"
            />
            <defs>
                <linearGradient id="roiRingGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
            </defs>
            <text x="48" y="52" textAnchor="middle" className="fill-white text-[13px] font-bold" style={{ fontFamily: 'ui-monospace, monospace' }}>
                {p.toFixed(0)}%
            </text>
        </svg>
    );
}

export function MarketOverviewPanel({ racePriceUsd, priceSource, sparkValues = [] }) {
    const pairs = [
        { sym: 'BTC/USDT', live: false },
        { sym: 'ETH/USDT', live: false },
        { sym: 'BNB/USDT', live: false },
        { sym: 'RACE/USDT', live: true },
    ];

    return (
        <section className="rx-market-ticker race-glass overflow-hidden rounded-2xl border border-cyan-400/20 p-4 sm:p-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                    <h2 className="font-poppins text-lg font-bold text-white">Market overview</h2>
                    <p className="text-xs text-slate-400">RACE price from your connected swap; external pairs not wired.</p>
                </div>
                <Link href={route('swap')} className="text-xs font-bold text-cyan-400 hover:text-cyan-300">
                    Open trading →
                </Link>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {pairs.map((p) => (
                    <motion.div
                        key={p.sym}
                        whileHover={{ y: -3 }}
                        className="rounded-xl border border-white/10 bg-[#060b14]/80 p-3"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <p className="font-mono text-xs font-bold text-cyan-200">{p.sym}</p>
                            {p.live ? <span className="rx-badge rx-badge--success">Live</span> : <span className="rx-badge rx-badge--pending">N/A</span>}
                        </div>
                        {p.live ? (
                            <>
                                <p className="mt-2 font-mono text-lg font-extrabold text-white">{formatRacePrice(racePriceUsd)}</p>
                                <p className="mt-0.5 text-[10px] text-slate-500">{priceSource ? `Source: ${priceSource}` : 'Internal swap quote'}</p>
                                <DashboardSparkline values={sparkValues} stroke="#22d3ee" className="mt-2" />
                            </>
                        ) : (
                            <p className="mt-3 text-xs leading-relaxed text-slate-500">No live market feed configured in this app.</p>
                        )}
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

function formatRacePrice(value) {
    const n = Number(value);
    if (Number.isNaN(n)) return '—';
    return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD', minimumFractionDigits: 4, maximumFractionDigits: 4 }).format(n);
}

export function StakingOverview({ summary }) {
    const progress =
        Number(summary.principal_invested_usd) > 0
            ? Math.min(100, (Number(summary.active_principal_usd) / Number(summary.principal_invested_usd)) * 100)
            : summary.active_investments > 0
              ? 100
              : 0;
    const roiVsPrincipal =
        Number(summary.principal_invested_usd) > 0
            ? (Number(summary.roi_paid_usd) / Number(summary.principal_invested_usd)) * 100
            : 0;

    return (
        <section className="race-glass h-full rounded-2xl border border-cyan-400/15 p-4 sm:p-5">
            <div className="flex items-center gap-3">
                <Icon3DTarget />
                <div>
                    <h2 className="font-poppins text-lg font-bold text-white">Investment &amp; staking</h2>
                    <p className="text-xs text-slate-400">Active stakes and ROI paid on your book.</p>
                </div>
                <RoiRing pct={roiVsPrincipal} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-2">
                <MetricPill label="Active investments" value={String(summary.active_investments ?? 0)} />
                <MetricPill label="Total staked" value={formatUsd(summary.principal_invested_usd)} />
                <MetricPill label="Active principal" value={formatUsd(summary.active_principal_usd)} />
                <MetricPill label="Accumulated ROI" value={formatUsd(summary.roi_paid_usd)} />
            </div>
            <div className="mt-4">
                <div className="flex justify-between text-[11px] text-slate-400">
                    <span>Active vs total staked</span>
                    <span>{progress.toFixed(0)}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                </div>
            </div>
            <Link href={route('investment')} className="mt-4 inline-flex text-xs font-bold text-cyan-400 hover:text-cyan-300">
                Manage staking →
            </Link>
        </section>
    );
}

export function TeamOverview({ summary }) {
    return (
        <section className="race-glass h-full rounded-2xl border border-violet-400/15 p-4 sm:p-5">
            <div className="flex items-center gap-3">
                <Icon3DTeam />
                <div>
                    <h2 className="font-poppins text-lg font-bold text-white">Team overview</h2>
                    <p className="text-xs text-slate-400">Unlimited depth team stats.</p>
                </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
                <MetricPill label="Total members" value={String(summary.team_size ?? 0)} />
                <MetricPill label="Direct referrals" value={String(summary.direct_referrals ?? 0)} />
                <MetricPill label="Team business" value={formatUsd(summary.total_team_business_usd)} />
                <MetricPill label="Withdrawn" value={formatUsd(summary.total_withdrawn_usd)} />
            </div>
            <Link href={route('team')} className="mt-4 inline-flex text-xs font-bold text-violet-300 hover:text-violet-200">
                Open team explorer →
            </Link>
        </section>
    );
}

export function RewardsOverview({ summary, buckets }) {
    const b = buckets ?? {};
    return (
        <section className="race-glass rounded-2xl border border-amber-400/15 p-4 sm:p-5">
            <div className="flex items-center gap-3">
                <Icon3DTrophy />
                <h2 className="font-poppins text-lg font-bold text-white">Rewards overview</h2>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
                <MetricPill label="Wallet balance" value={formatUsd(summary.balance_usd)} />
                <MetricPill label="Daily claim bucket" value={formatUsd(b.daily_claim_usd)} />
                <MetricPill label="Other rewards" value={formatUsd(b.other_usd)} />
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <MetricPill label="Earned (daily)" value={formatUsd(b.daily_claim_earned_usd)} />
                <MetricPill label="Earned (other)" value={formatUsd(b.other_earned_usd)} />
            </div>
        </section>
    );
}

export function RecentTransactionsTable({ rows, typeLabels }) {
    const list = rows ?? [];

    return (
        <section className="rx-table-glass race-glass overflow-hidden rounded-2xl border border-white/10">
            <div className="flex flex-wrap items-end justify-between gap-2 border-b border-white/10 px-4 py-4 sm:px-5">
                <div>
                    <h2 className="font-poppins text-lg font-bold text-white">Recent transactions</h2>
                    <p className="text-xs text-slate-400">Latest ledger movements on your account.</p>
                </div>
                <Link href={route('transactions')} className="text-xs font-bold text-cyan-400 hover:text-cyan-300">
                    View all →
                </Link>
            </div>
            {list.length === 0 ? (
                <p className="px-4 py-10 text-center text-sm text-slate-500 sm:px-5">No transactions yet.</p>
            ) : (
                <>
                    <div className="hidden md:block">
                        <table className="min-w-full text-left text-sm">
                            <thead className="bg-white/[0.03] text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                <tr>
                                    <th className="px-5 py-3">ID</th>
                                    <th className="px-5 py-3">Type</th>
                                    <th className="px-5 py-3 text-right">Amount</th>
                                    <th className="px-5 py-3">Date</th>
                                    <th className="px-5 py-3">Status</th>
                                    <th className="px-5 py-3">Details</th>
                                </tr>
                            </thead>
                            <tbody>
                                {list.map((r) => (
                                    <tr key={r.id} className="border-t border-white/[0.06] transition hover:bg-cyan-500/[0.06]">
                                        <td className="px-5 py-3 font-mono text-xs text-slate-400">#{r.id}</td>
                                        <td className="px-5 py-3 text-slate-200">{typeLabels?.[r.entry_type] ?? r.entry_type}</td>
                                        <td className="px-5 py-3 text-right font-mono font-bold text-emerald-400">+{formatUsd(r.amount_usd)}</td>
                                        <td className="px-5 py-3 text-xs text-slate-500">
                                            {r.created_at ? new Date(r.created_at).toLocaleString() : '—'}
                                        </td>
                                        <td className="px-5 py-3">
                                            <span className="rx-badge rx-badge--success">Posted</span>
                                        </td>
                                        <td className="px-5 py-3 text-xs text-slate-400">
                                            {r.balance_after_usd != null ? `Balance ${formatUsd(r.balance_after_usd)}` : '—'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <ul className="divide-y divide-white/[0.06] md:hidden">
                        {list.map((r) => (
                            <li key={r.id} className="px-4 py-3">
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-sm font-semibold text-slate-200">{typeLabels?.[r.entry_type] ?? r.entry_type}</p>
                                    <span className="rx-badge rx-badge--success">Posted</span>
                                </div>
                                <p className="mt-0.5 font-mono text-[10px] text-slate-500">#{r.id}</p>
                                <div className="mt-1 flex items-center justify-between text-xs">
                                    <span className="text-slate-500">{r.created_at ? new Date(r.created_at).toLocaleString() : '—'}</span>
                                    <span className="font-mono font-bold text-emerald-400">+{formatUsd(r.amount_usd)}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </section>
    );
}

function formatUsd(value) {
    const n = Number(value);
    if (Number.isNaN(n)) return '—';
    return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
}