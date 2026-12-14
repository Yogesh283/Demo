import DemoBanner from '@demo/components/DemoBanner';
import { demoUser } from '@demo/mock/data';
import { NavLink, Outlet } from 'react-router-dom';

const nav = [
    { to: '/member', end: true, label: 'Dashboard' },
    { to: '/member/swap', label: 'Swap' },
    { to: '/member/staking', label: 'Staking' },
    { to: '/member/withdrawal', label: 'Withdrawal' },
    { to: '/member/wallet', label: 'Wallet' },
    { to: '/member/transactions', label: 'Transactions' },
    { to: '/member/team', label: 'Team' },
    { to: '/member/leadership', label: 'Leadership' },
    { to: '/member/support', label: 'Support' },
];

export default function MemberLayout() {
    return (
        <div className="demo-grid-bg min-h-screen bg-demo-bg">
            <DemoBanner />
            <div className="mx-auto flex min-h-[calc(100vh-40px)] max-w-7xl">
                <aside className="hidden w-60 shrink-0 flex-col border-r border-white/[0.06] bg-demo-surface/80 p-4 lg:flex">
                    <div className="mb-8 px-2">
                        <p className="font-display text-lg font-bold bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">
                            Demo Network
                        </p>
                        <p className="mt-1 text-xs text-demo-muted">Member panel</p>
                    </div>
                    <nav className="flex flex-1 flex-col gap-1">
                        {nav.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.end}
                                className={({ isActive }) =>
                                    `rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                                        isActive
                                            ? 'bg-gradient-to-r from-violet-600/40 to-cyan-600/20 text-white'
                                            : 'text-demo-muted hover:bg-white/5 hover:text-white'
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                    <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs">
                        <p className="font-semibold text-white">{demoUser.name}</p>
                        <p className="text-demo-muted">{demoUser.memberCode}</p>
                    </div>
                </aside>
                <div className="flex min-w-0 flex-1 flex-col">
                    <header className="flex items-center justify-between border-b border-white/[0.06] bg-demo-surface/50 px-4 py-4 backdrop-blur-md lg:px-8">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-wider text-violet-300/90">Member</p>
                            <h1 className="font-display text-lg font-bold text-white">{demoUser.rank}</h1>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="hidden rounded-lg bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 sm:inline">
                                Wallet {demoUser.wallet}
                            </span>
                            <NavLink to="/" className="btn-ghost text-xs">
                                Exit demo
                            </NavLink>
                        </div>
                    </header>
                    <main className="flex-1 p-4 lg:p-8">
                        <Outlet />
                    </main>
                </div>
            </div>
            <nav className="fixed bottom-0 left-0 right-0 flex gap-1 overflow-x-auto border-t border-white/10 bg-demo-surface/95 p-2 lg:hidden">
                {nav.slice(0, 5).map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) =>
                            `shrink-0 rounded-lg px-3 py-2 text-xs font-medium ${isActive ? 'bg-violet-600/40 text-white' : 'text-demo-muted'}`
                        }
                    >
                        {item.label}
                    </NavLink>
                ))}
            </nav>
        </div>
    );
}