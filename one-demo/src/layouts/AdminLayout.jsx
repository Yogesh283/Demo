import DemoBanner from '@demo/components/DemoBanner';
import { NavLink, Outlet } from 'react-router-dom';

const nav = [
    { to: '/admin', end: true, label: 'Dashboard' },
    { to: '/admin/members', label: 'Members' },
    { to: '/admin/withdrawals', label: 'Withdrawals' },
    { to: '/admin/swaps', label: 'Swaps' },
];

export default function AdminLayout() {
    return (
        <div className="min-h-screen bg-slate-950">
            <DemoBanner />
            <div className="flex min-h-[calc(100vh-40px)]">
                <aside className="w-56 shrink-0 border-r border-white/10 bg-slate-900/90 p-4">
                    <p className="font-display text-lg font-bold text-white">Demo Network</p>
                    <p className="mb-6 text-xs text-slate-400">Administration (English)</p>
                    <nav className="space-y-1">
                        {nav.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.end}
                                className={({ isActive }) =>
                                    `block rounded-lg px-3 py-2 text-sm font-medium ${
                                        isActive ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                    <NavLink to="/" className="btn-ghost mt-8 w-full text-xs">
                        Back to home
                    </NavLink>
                </aside>
                <main className="min-w-0 flex-1 bg-slate-950 p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}