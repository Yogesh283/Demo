import { DEMO_PROJECT_NAME } from '@demo/brand/demoBrand';
import DemoLogo from '@demo/components/DemoLogo';
import { I3Chart, I3Coins, I3Gift, I3Stake, I3Team, I3Trophy, I3Wallet } from '@demo/components/Demo3DIcons';
import { useAuth } from '@demo/demo/auth';
import { pathForRoute } from '@demo/demo/routes';
import { memberStats } from '@demo/mock/data';
import { PLAN_INCOME_ITEMS } from '@demo/mock/planIncome';
import { transactionsForIncome } from '@demo/mock/incomeTransactions';
import { usd, race } from '@demo/lib/format';
import { useDemoToast } from '@demo/components/DemoToast';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useMemo, useState } from 'react';

function StatTile({ icon, label, value, accent }) {
    return (
        <motion.div whileHover={{ y: -4 }} className={`rx-stat-gradient rounded-2xl border border-white/10 p-4 ${accent}`}>
            <div className="flex items-center gap-3">
                {icon}
                <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
                    <p className="mt-1 truncate font-mono text-lg font-bold text-white">{value}</p>
                </div>
            </div>
        </motion.div>
    );
}

const shortcuts = [
    { to: 'investment', label: 'Staking', Icon: I3Stake },
    { to: 'rewards', label: 'Rewards', Icon: I3Gift },
    { to: 'team', label: 'Team', Icon: I3Team },
    { to: 'wallet', label: 'Wallet', Icon: I3Wallet },
    { to: 'transactions', label: 'Ledger', Icon: I3Chart },
    { to: 'swap', label: 'Swap', Icon: I3Coins },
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
            <div className="race-glass rounded-2xl border border-cyan-400/20 p-4 sm:flex sm:items-center sm:justify-between sm:p-5">
                <div className="flex items-center gap-3">
                    <DemoLogo className="h-11 w-11" />
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300/90">{DEMO_PROJECT_NAME}</p>
                        <h1 className="font-poppins text-xl font-bold text-white sm:text-2xl">Welcome back, {name}</h1>
                        <p className="mt-0.5 text-sm text-slate-400">Your preview hub — staking, team rewards, and income ledgers in one place.</p>
                    </div>
                </div>
                <p className="mt-3 font-mono text-xs text-slate-500 sm:mt-0 sm:text-right">
                    ID <span className="text-violet-300">{user?.member_code || code}</span>
                </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <StatTile icon={<I3Wallet />} label="Virtual balance" value={usd(memberStats.balanceUsd)} accent="border-cyan-400/20" />
                <StatTile icon={<I3Chart />} label="Today's income" value={usd(memberStats.incomeTodayUsd)} accent="border-violet-400/20" />
                <StatTile icon={<I3Trophy />} label="Lifetime income" value={usd(memberStats.totalIncomeUsd)} accent="border-emerald-400/20" />
                <StatTile icon={<I3Coins />} label="DNET balance" value={race(memberStats.raceBalance, 2)} accent="border-amber-400/20" />
            </div>

            <div className="race-glass grid gap-5 rounded-2xl border border-white/10 p-4 sm:p-5 lg:grid-cols-2">
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-cyan-300">Grow your network</p>
                    <h2 className="mt-1 font-poppins text-lg font-bold text-white">Referral link</h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        Share this link — new members join under your demo sponsor code. Copy and send in chat or social.
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                        Join code: <span className="font-mono font-bold text-emerald-300">{code}</span>
                    </p>
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                        <input
                            readOnly
                            value={referralLink}
                            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 font-mono text-[11px] text-slate-200"
                        />
                        <button type="button" onClick={copyLink} className="btn-primary shrink-0 px-5 py-2.5 text-sm">
                            {copied ? 'Copied' : 'Copy link'}
                        </button>
                    </div>
                </div>
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-violet-300">Shortcuts</p>
                    <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-3">
                        {shortcuts.map(({ to, label, Icon }) => (
                            <Link
                                key={to}
                                to={pathForRoute(to)}
                                className="flex flex-col items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-2.5 transition hover:border-cyan-400/30 hover:bg-cyan-500/5"
                            >
                                <Icon sm />
                                <span className="text-[10px] font-bold text-slate-300">{label}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            <div className="race-glass rounded-2xl border border-violet-400/15 p-4 sm:p-5">
                <div className="flex flex-wrap items-end justify-between gap-2">
                    <div>
                        <h2 className="font-poppins text-lg font-bold text-white">Income streams</h2>
                        <p className="text-xs text-slate-400">Tap a row to open its demo ledger — no extra menus.</p>
                    </div>
                    <Link to={pathForRoute('transactions')} className="text-xs font-bold text-cyan-400 hover:text-cyan-300">
                        Full ledger →
                    </Link>
                </div>
                <ul className="mt-4 divide-y divide-white/[0.06]">
                    {PLAN_INCOME_ITEMS.map((item) => (
                        <li key={item.key}>
                            <Link
                                to={pathForRoute('transactions', { income: item.key, date: 'all' })}
                                className="flex items-center justify-between gap-3 py-3 transition hover:bg-white/[0.03] sm:px-2"
                            >
                                <div>
                                    <p className="text-sm font-semibold text-white">{item.label}</p>
                                    <p className="text-[11px] text-slate-500">{item.short}</p>
                                </div>
                                <motion.span className="text-right font-mono text-sm text-emerald-400">
                                    {usd(item.total)}
                                </motion.span>
                            </Link>
                        </li>
                    ))}
                </ul>
                {recent.length > 0 ? (
                    <div className="mt-4 border-t border-white/10 pt-4">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Latest credits</p>
                        <ul className="mt-2 space-y-2">
                            {recent.map((r) => (
                                <li key={r.id} className="flex justify-between text-xs text-slate-400">
                                    <span className="truncate pr-2 text-slate-300">{r.description}</span>
                                    <span className="font-mono text-emerald-400">+{usd(r.amount)}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : null}
            </div>
        </div>
    );
}