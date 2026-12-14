import { DEMO_PROJECT_NAME } from '@demo/brand/demoBrand';
import DemoLogo from '@demo/components/DemoLogo';
import { I3Chart, I3Coins, I3Gift, I3Stake, I3Team, I3Trophy, I3Wallet } from '@demo/components/Demo3DIcons';
import { useAuth } from '@demo/demo/auth';
import { pathForRoute } from '@demo/demo/routes';
import { incomeBreakdown, memberStats } from '@demo/mock/data';
import { PLAN_INCOME_ITEMS } from '@demo/mock/planIncome';
import { transactionsForIncome } from '@demo/mock/incomeTransactions';
import { usd, race } from '@demo/lib/format';
import { useDemoToast } from '@demo/components/DemoToast';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useMemo, useState } from 'react';

function StatTile({ icon, label, value, change, up = true }) {
    return (
        <motion.div whileHover={{ y: -4 }} className="trading-stat-card rounded-2xl p-4">
            <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                    {icon}
                    <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400/70">{label}</p>
                        <p className="mt-1 truncate font-mono text-lg font-bold text-white">{value}</p>
                    </div>
                </div>
                {change ? <span className={`roi-pill shrink-0 ${up ? 'up' : 'down'}`}>{change}</span> : null}
            </div>
        </motion.div>
    );
}

const shortcuts = [
    { to: 'investment', label: 'Stake / ROI', Icon: I3Stake },
    { to: 'swap', label: 'Trade', Icon: I3Coins },
    { to: 'rewards', label: 'Yield', Icon: I3Gift },
    { to: 'team', label: 'Network', Icon: I3Team },
    { to: 'wallet', label: 'Portfolio', Icon: I3Wallet },
    { to: 'transactions', label: 'P&L Ledger', Icon: I3Chart },
];

export default function DemoMemberDashboard() {
    const { user } = useAuth();
    const toast = useDemoToast();
    const [copied, setCopied] = useState(false);
    const name = user?.name?.trim() || 'Member';
    const code = (user?.referral_code || 'DN784291').toString().toUpperCase();

    const referralLink = useMemo(() => {
        if (typeof window === 'undefined') return '';
        return `${window.location.origin}${window.location.pathname.replace(/index\.html$/, '')}#/register?join_code=${encodeURIComponent(code)}`;
    }, [code]);

    const recent = transactionsForIncome(null).slice(0, 3);

    const copyLink = async () => {
        await navigator.clipboard.writeText(referralLink);
        setCopied(true);
        toast('Referral link copied');
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-5">
            <div className="trading-ticker rounded-xl">
                <span>
                    DNET <span className="up">▲ {memberStats.racePriceUsd.toFixed(4)}</span>
                </span>
                <span>
                    Stake APY <span className="up">{memberStats.apyHighlight}%</span>
                </span>
                <span>
                    Today ROI <span className="up">+{memberStats.roiTodayPct}%</span>
                </span>
                <span>Active stakes {memberStats.activeStakes}</span>
                <span>Principal {usd(memberStats.stakePrincipalUsd)}</span>
            </div>

            <div className="trading-panel rounded-2xl p-4 sm:flex sm:items-center sm:justify-between sm:p-5">
                <div className="flex items-center gap-3">
                    <DemoLogo className="h-11 w-11" />
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400/90">{DEMO_PROJECT_NAME} · Investor desk</p>
                        <h1 className="font-poppins text-xl font-bold text-white sm:text-2xl">Welcome, {name}</h1>
                        <p className="mt-0.5 text-sm text-slate-400">
                            Track staking ROI, network yield, and simulated trades — demo portfolio view.
                        </p>
                    </div>
                </div>
                <p className="mt-3 font-mono text-xs text-slate-500 sm:mt-0 sm:text-right">
                    Trader ID <span className="text-emerald-300">{user?.member_code || code}</span>
                </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <StatTile
                    icon={<I3Wallet />}
                    label="Portfolio (USDT)"
                    value={usd(memberStats.balanceUsd)}
                    change={`+${memberStats.portfolioChangePct}%`}
                />
                <StatTile icon={<I3Chart />} label="Today's ROI" value={usd(memberStats.incomeTodayUsd)} change={`+${memberStats.roiTodayPct}%`} />
                <StatTile icon={<I3Trophy />} label="Lifetime yield" value={usd(memberStats.totalIncomeUsd)} change="+All time" />
                <StatTile icon={<I3Coins />} label="DNET holdings" value={race(memberStats.raceBalance, 2)} change="Trade" />
            </div>

            <div className="trading-panel grid gap-5 rounded-2xl p-4 sm:p-5 lg:grid-cols-2">
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Referral growth</p>
                    <h2 className="mt-1 font-poppins text-lg font-bold text-white">Invite investors</h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">Share your link to grow network volume and unlock team ROI tiers (demo).</p>
                    <p className="mt-2 text-xs text-slate-500">
                        Code: <span className="font-mono font-bold text-emerald-300">{code}</span>
                    </p>
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                        <input
                            readOnly
                            value={referralLink}
                            className="min-w-0 flex-1 rounded-xl border border-emerald-500/20 bg-black/40 px-3 py-2.5 font-mono text-[11px] text-slate-200"
                        />
                        <button type="button" onClick={copyLink} className="btn-primary shrink-0 border-emerald-500/30 from-emerald-600 to-lime-600 px-5 py-2.5 text-sm">
                            {copied ? 'Copied' : 'Copy link'}
                        </button>
                    </div>
                </div>
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-lime-400">Quick trade & invest</p>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                        {shortcuts.map(({ to, label, Icon }) => (
                            <Link key={to} to={pathForRoute(to)} className="trading-shortcut flex flex-col items-center gap-1.5 rounded-xl p-2.5">
                                <Icon sm />
                                <span className="text-center text-[10px] font-bold leading-tight text-slate-300">{label}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            <div className="trading-panel rounded-2xl p-4 sm:p-5">
                <div className="flex flex-wrap items-end justify-between gap-2">
                    <div>
                        <h2 className="font-poppins text-lg font-bold text-white">ROI income streams</h2>
                        <p className="text-xs text-slate-400">Tap a row for full P&amp;L ledger (demo data).</p>
                    </div>
                    <Link to={pathForRoute('transactions')} className="text-xs font-bold text-emerald-400 hover:text-emerald-300">
                        Full ledger →
                    </Link>
                </div>
                <ul className="mt-4 divide-y divide-emerald-500/10">
                    {PLAN_INCOME_ITEMS.map((item) => (
                        <li key={item.key}>
                            <Link
                                to={pathForRoute('transactions', { income: item.key, date: 'all' })}
                                className="flex items-center justify-between gap-3 py-3 transition hover:bg-emerald-500/[0.04] sm:px-2"
                            >
                                <div>
                                    <p className="text-sm font-semibold text-white">{item.label}</p>
                                    <p className="text-[11px] text-slate-500">{item.short}</p>
                                </div>
                                <span className="font-mono text-sm text-emerald-400">+{usd(item.total)}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="mt-4 grid gap-2 border-t border-emerald-500/10 pt-4 sm:grid-cols-2 lg:grid-cols-3">
                    {incomeBreakdown.slice(0, 3).map((b) => (
                        <div key={b.label} className="rounded-lg border border-white/5 bg-black/20 px-3 py-2">
                            <p className="text-[10px] uppercase text-slate-500">{b.label}</p>
                            <p className="font-mono text-sm font-bold text-white">{usd(b.amount)}</p>
                            <p className="text-[10px] text-emerald-400">{b.pct}% alloc.</p>
                        </div>
                    ))}
                </div>
                {recent.length > 0 ? (
                    <div className="mt-4 border-t border-emerald-500/10 pt-4">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Latest credits</p>
                        <ul className="mt-2 space-y-2">
                            {recent.map((r) => (
                                <li key={r.id} className="flex justify-between text-xs">
                                    <span className="truncate pr-2 text-slate-300">{r.description}</span>
                                    <span className="font-mono font-bold text-emerald-400">+{usd(r.amount)}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : null}
            </div>
        </div>
    );
}