import { I3Chart, I3Coins, I3Stake, I3Wallet } from '@demo/components/Demo3DIcons';
import { memberStats, stakes } from '@demo/mock/data';
import { usd } from '@demo/lib/format';
import { Link } from '@demo/shim/inertia-react';
import { motion } from 'framer-motion';

const dailyRoiWeek = [
    { label: 'M', pct: 0.28, color: 'from-violet-500 to-fuchsia-500' },
    { label: 'T', pct: 0.31, color: 'from-fuchsia-500 to-pink-500' },
    { label: 'W', pct: 0.29, color: 'from-pink-500 to-rose-500' },
    { label: 'T', pct: 0.35, color: 'from-amber-400 to-orange-500' },
    { label: 'F', pct: 0.32, color: 'from-emerald-400 to-teal-500' },
    { label: 'S', pct: 0.3, color: 'from-cyan-400 to-sky-500' },
    { label: 'S', pct: memberStats.roiTodayPct, color: 'from-lime-400 to-emerald-500' },
];

const steps = [
    { icon: <I3Wallet />, title: 'Invest', text: 'Lock USDT into duration-based staking packages.', accent: 'demo-landing__iroi-card--violet' },
    { icon: <I3Chart />, title: 'Daily ROI', text: 'Rewards accrue every day to the virtual income wallet.', accent: 'demo-landing__iroi-card--emerald' },
    { icon: <I3Stake />, title: 'Grow', text: 'Claim, compound, or scale team ROI sharing on directs.', accent: 'demo-landing__iroi-card--cyan' },
];

export default function InvestmentDailyRoiLandingSection() {
    const maxBar = Math.max(...dailyRoiWeek.map((d) => d.pct), 0.01);

    return (
        <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="demo-landing__invest-spotlight relative overflow-hidden rounded-3xl border p-5 sm:p-8"
        >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-emerald-500/25 blur-3xl" />

            <div className="relative flex flex-wrap items-center gap-3">
                <I3Coins />
                <span className="demo-landing__iroi-badge rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">
                    Featured · Investment &amp; Daily ROI
                </span>
            </div>

            <h2 className="relative mt-4 font-poppins text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                <span className="demo-landing__iroi-title bg-clip-text text-transparent">
                    Stake once, earn every day
                </span>
            </h2>
            <p className="relative mt-3 max-w-3xl text-sm leading-relaxed text-violet-100/70 sm:text-base">
                A blended investor story for your UAT walkthrough: <strong className="text-emerald-200">principal at work</strong>{' '}
                in active packages, plus <strong className="text-cyan-200">calendar daily ROI</strong> posted as separate ledger
                credits — illustrated with demo numbers only.
            </p>

            <div className="relative mt-8 grid gap-4 sm:grid-cols-3">
                {[
                    { label: 'Demo staked', value: usd(memberStats.stakePrincipalUsd), hint: `${memberStats.activeStakes} packages` },
                    { label: 'Today’s ROI', value: usd(memberStats.incomeTodayUsd), hint: `+${memberStats.roiTodayPct}% pulse` },
                    { label: 'Blended APY', value: `${memberStats.apyHighlight}%`, hint: 'Sample highlight rate' },
                ].map((s, i) => (
                    <motion.div
                        key={s.label}
                        whileHover={{ y: -4 }}
                        className={`demo-landing__iroi-stat demo-landing__iroi-card--${['violet', 'emerald', 'amber'][i]} rounded-2xl p-4`}
                    >
                        <p className="text-[10px] font-bold uppercase tracking-wider text-white/60">{s.label}</p>
                        <p className="mt-1 font-mono text-xl font-extrabold text-white sm:text-2xl">{s.value}</p>
                        <p className="mt-1 text-xs text-violet-100/50">{s.hint}</p>
                    </motion.div>
                ))}
            </div>

            <div className="relative mt-8 grid gap-4 lg:grid-cols-5">
                <div className="grid gap-3 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-1">
                    {steps.map((st) => (
                        <label key={st.title} className="demo-landing__iroi-step">
                            <div className="flex items-center gap-3">
                                {st.icon}
                                <div>
                                    <p className="font-poppins text-sm font-bold text-white">{st.title}</p>
                                    <p className="text-xs leading-relaxed text-violet-100/55">{st.text}</p>
                                </div>
                            </div>
                        </label>
                    ))}
                </div>
                <motion.div className="demo-landing__iroi-chart lg:col-span-2" whileHover={{ scale: 1.01 }}>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-amber-200/80">7-day ROI rhythm</p>
                    <p className="mt-1 text-xs text-violet-100/45">Preview chart — not live market data.</p>
                    <div className="mt-4 flex h-24 items-end justify-between gap-1">
                        {dailyRoiWeek.map((d, i) => (
                            <div key={i} className="flex flex-1 flex-col items-center gap-1">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${(d.pct / maxBar) * 100}%` }}
                                    transition={{ delay: 0.2 + i * 0.05, duration: 0.4 }}
                                    className={`w-full min-h-[4px] rounded-t-md bg-gradient-to-t ${d.color}`}
                                />
                                <span className="text-[9px] text-violet-200/50">{d.label}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            <div className="relative mt-8 grid gap-3 sm:grid-cols-3">
                {stakes.map((s) => (
                    <div key={s.id} className="demo-landing__iroi-stake rounded-xl p-4">
                        <p className="font-mono text-[10px] text-amber-200/70">{s.id}</p>
                        <p className="mt-1 font-poppins text-sm font-bold text-white">{s.package}</p>
                        <p className="mt-2 font-mono text-lg font-bold text-emerald-300">{usd(s.principal)}</p>
                        <p className="mt-1 text-xs text-violet-100/50">
                            {s.apy}% APY · {s.daysLeft}d left · earned {usd(s.earned)}
                        </p>
                    </div>
                ))}
            </div>

            <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/register" className="demo-landing__cta inline-flex items-center justify-center px-6 py-3 text-sm font-bold">
                    Try investment flow in demo
                </Link>
                <Link
                    href="/login"
                    className="inline-flex items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10 px-6 py-3 text-sm font-semibold text-cyan-100 hover:bg-cyan-500/15"
                >
                    Sign in to member desk
                </Link>
            </div>
        </motion.section>
    );
}