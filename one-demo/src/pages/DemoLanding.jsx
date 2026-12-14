import { DEMO_PROJECT_NAME, DEMO_TAGLINE } from '@demo/brand/demoBrand';
import DemoLogo from '@demo/components/DemoLogo';
import InvestmentDailyRoiLandingSection from '@demo/components/InvestmentDailyRoiLandingSection';
import { EMBLEM_PLAN_INTRO, EMBLEM_PLAN_PILLARS } from '@demo/mock/emblemPlanCopy';
import { PLAN_INCOME_ITEMS } from '@demo/mock/planIncome';
import { usd } from '@demo/lib/format';
import { Head, Link } from '@demo/shim/inertia-react';
import { motion } from 'framer-motion';
import { Link as RLink } from 'react-router-dom';

const features = [
    { title: 'Member portal', desc: 'Dashboard, staking, swap, team, withdrawals — production-style navigation with demo data.', icon: '◆' },
    { title: 'Emblem plan hub', desc: 'Five income pillars each open a dedicated English ledger page for client review.', icon: '◇' },
    { title: 'Safe UAT build', desc: 'One-click access. No database, chain, or live credentials required.', icon: '○' },
];

export default function DemoLanding() {
    return (
        <div className="demo-landing demo-landing--plum relative min-h-screen overflow-hidden text-white">
            <Head title="Home" />
            <div className="demo-landing__mesh pointer-events-none absolute inset-0" aria-hidden />
            <motion.div
                className="demo-landing__orb demo-landing__orb--a"
                animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="demo-landing__orb demo-landing__orb--b"
                animate={{ x: [0, -24, 0], y: [0, 16, 0] }}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            />

            <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
                <RLink to="/" className="flex items-center gap-3">
                    <div>
                        <DemoLogo className="h-11 w-11" showName nameClassName="text-white" />
                        <p className="mt-0.5 pl-[3.25rem] text-[11px] text-violet-200/60">Client preview build</p>
                    </div>
                </RLink>
                <nav className="flex items-center gap-2 sm:gap-3">
                    <RLink to="/admin/login" className="hidden rounded-xl px-4 py-2 text-xs font-semibold text-violet-100/80 hover:text-white sm:inline">
                        Admin
                    </RLink>
                    <Link href="/login" className="rounded-xl border border-white/12 bg-white/5 px-4 py-2 text-xs font-semibold hover:bg-white/10 sm:text-sm">
                        Sign in
                    </Link>
                    <Link href="/register" className="demo-landing__cta px-4 py-2 text-xs font-bold sm:text-sm">
                        Get started
                    </Link>
                </nav>
            </header>

            <main className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-6 sm:px-8 sm:pt-10">
                <InvestmentDailyRoiLandingSection />

                <motion.div
                    className="mt-16 sm:mt-20"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55 }}
                >
                    <h1 className="max-w-3xl font-poppins text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">
                        Preview the{' '}
                        <span className="demo-landing__headline-gradient bg-clip-text text-transparent">
                            Community Rewards Program
                        </span>
                    </h1>
                    <p className="mt-6 max-w-2xl text-base leading-relaxed text-violet-100/55 sm:text-lg">
                        {DEMO_TAGLINE}. Walk through emblem-plan incomes, member tools, and admin operations — exactly as stakeholders expect in production, without backend setup.
                    </p>
                    <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <Link href="/register" className="demo-landing__cta inline-flex items-center justify-center px-8 py-3.5 text-sm">
                            Open member demo
                        </Link>
                        <RLink
                            to="/admin/login"
                            className="inline-flex items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-8 py-3.5 text-sm font-semibold text-emerald-100 backdrop-blur-md hover:bg-emerald-500/15"
                        >
                            Open admin demo
                        </RLink>
                    </div>
                </motion.div>

                <section className="mt-20 grid gap-5 md:grid-cols-3">
                    {features.map((f, i) => (
                        <motion.article
                            key={f.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 + i * 0.08 }}
                            className="demo-landing__card rounded-2xl p-6 transition-transform hover:-translate-y-1"
                        >
                            <span className="text-2xl text-emerald-400">{f.icon}</span>
                            <h2 className="mt-4 font-poppins text-lg font-bold">{f.title}</h2>
                            <p className="mt-2 text-sm leading-relaxed text-violet-100/50">{f.desc}</p>
                        </motion.article>
                    ))}
                </section>

                <section className="mt-24">
                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-200/80">Emblem plan</p>
                    <h2 className="mt-2 font-poppins text-2xl font-bold text-white sm:text-3xl">{EMBLEM_PLAN_INTRO.title}</h2>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-violet-100/55 sm:text-base">{EMBLEM_PLAN_INTRO.subtitle}</p>
                    <div className="mt-10 space-y-5">
                        {EMBLEM_PLAN_PILLARS.map((pillar, i) => {
                            const stats = PLAN_INCOME_ITEMS.find((p) => p.key === pillar.key);
                            return (
                                <motion.article
                                    key={pillar.key}
                                    initial={{ opacity: 0, x: -12 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className="demo-landing__pillar rounded-2xl border p-6 sm:p-8"
                                >
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                        <div className="min-w-0">
                                            <span className="font-mono text-xs text-amber-200/70">Pillar {i + 1} of 5</span>
                                            <h3 className="mt-1 font-poppins text-xl font-bold text-white">{pillar.label}</h3>
                                            <p className="mt-2 text-sm leading-relaxed text-violet-100/55">{pillar.summary}</p>
                                        </div>
                                        {stats ? (
                                            <motion.div
                                                whileHover={{ scale: 1.03 }}
                                                className="shrink-0 rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-right backdrop-blur-sm"
                                            >
                                                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300/90">Demo lifetime</p>
                                                <p className="font-mono text-lg font-bold text-emerald-300">{usd(stats.total)}</p>
                                            </motion.div>
                                        ) : null}
                                    </div>
                                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                                        {pillar.bullets.map((b) => (
                                            <li key={b} className="flex gap-2 text-xs leading-relaxed text-violet-100/50 sm:text-sm">
                                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden />
                                                {b}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.article>
                            );
                        })}
                    </div>
                </section>

                <section className="mt-20">
                    <h2 className="font-poppins text-xl font-bold text-white sm:text-2xl">Member dashboard preview</h2>
                    <p className="mt-2 max-w-xl text-sm text-violet-100/50">
                        Each pillar links to its own ledger screen with sample transactions and hover states.
                    </p>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {PLAN_INCOME_ITEMS.map((item) => (
                            <motion.div
                                key={item.key}
                                whileHover={{ y: -6, scale: 1.02 }}
                                className="demo-landing__card cursor-default rounded-2xl p-5 transition-shadow hover:shadow-[0_20px_50px_-20px_rgba(52,211,153,0.25)]"
                            >
                                <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400/90">{item.short}</p>
                                <p className="mt-2 font-semibold text-white">{item.label}</p>
                                <p className="mt-2 font-mono text-sm text-amber-200/90">{usd(item.total)} lifetime</p>
                            </motion.div>
                        ))}
                    </div>
                    <p className="mt-6 text-center text-xs text-violet-200/40">
                        <Link href="/register" className="font-semibold text-emerald-400 hover:text-emerald-300">
                            Create a demo account →
                        </Link>{' '}
                        to open every income page from the sidebar
                    </p>
                </section>

                <section className="demo-landing__stats mt-16 grid grid-cols-2 gap-4 rounded-2xl p-6 sm:grid-cols-4 sm:p-8">
                    {[
                        ['5', 'Plan income types'],
                        ['20+', 'Member screens'],
                        ['0', 'DB connections'],
                        ['1-click', 'Demo login'],
                    ].map(([v, l]) => (
                        <div key={l}>
                            <p className="font-mono text-2xl font-bold text-amber-200 sm:text-3xl">{v}</p>
                            <p className="mt-1 text-xs text-violet-200/45">{l}</p>
                        </div>
                    ))}
                </section>
            </main>

            <footer className="relative z-10 border-t border-white/[0.06] py-8 text-center text-xs text-violet-200/40">
                {DEMO_PROJECT_NAME} · Frontend preview · Emblem plan copy for demonstration only
            </footer>
        </div>
    );
}