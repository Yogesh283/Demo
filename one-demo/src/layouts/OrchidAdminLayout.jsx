import { adminMenu, labelForAdminSlug } from '@demo/demo/adminMenu';
import { useAuth } from '@demo/demo/auth';
import { useDemoToast } from '@demo/components/DemoToast';
import { adminKpis, adminMembers, adminSwaps, adminWithdrawals } from '@demo/mock/data';
import { usd } from '@demo/lib/format';
import DemoBanner from '@demo/components/DemoBanner';
import DemoLogo from '@demo/components/DemoLogo';
import DataTable from '@demo/components/DataTable';
import { NavLink, Outlet, useLocation, useParams } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';

function titleFromPath(pathname) {
    const slug = pathname.replace(/^\/admin\/?/, '').split('/')[0] || 'dashboard';
    if (!slug || slug === 'dashboard') return 'Dashboard';
    return labelForAdminSlug(slug);
}

function AdminSidebar({ onNavigate, signOutAdmin }) {
    return (
        <>
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 lg:block">
                <div>
                    <DemoLogo className="h-10 w-10" showName nameClassName="text-slate-900" />
                    <p className="mt-1 text-xs text-slate-500">Administration · English</p>
                </div>
                <button
                    type="button"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 lg:hidden"
                    aria-label="Close menu"
                    onClick={onNavigate}
                >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-2 py-3 text-sm">
                {adminMenu.map((group) => (
                    <div key={group.title} className="mb-4">
                        <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">{group.title}</p>
                        {group.items.map((item) => (
                            <NavLink
                                key={item.slug}
                                to={item.slug === 'dashboard' ? '/admin' : `/admin/${item.slug}`}
                                end={item.slug === 'dashboard'}
                                onClick={onNavigate}
                                className={({ isActive }) =>
                                    `block rounded-md px-3 py-2.5 ${isActive ? 'bg-[#007bff] text-white' : 'text-slate-700 hover:bg-slate-100'}`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </div>
                ))}
            </nav>
            <button
                type="button"
                onClick={() => {
                    onNavigate();
                    signOutAdmin();
                }}
                className="m-3 rounded-md border border-slate-200 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
                Sign out
            </button>
        </>
    );
}

export default function OrchidAdminLayout() {
    const { signOutAdmin } = useAuth();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const pageTitle = useMemo(() => titleFromPath(location.pathname), [location.pathname]);

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="flex min-h-screen bg-[#f8f9fa] text-slate-800">
            {menuOpen ? (
                <button
                    type="button"
                    className="fixed inset-0 z-40 bg-black/45 lg:hidden"
                    aria-label="Close menu backdrop"
                    onClick={closeMenu}
                />
            ) : null}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[min(100vw-3rem,18rem)] flex-col border-r border-slate-200 bg-white shadow-xl transition-transform duration-200 ease-out lg:static lg:z-auto lg:w-64 lg:shrink-0 lg:translate-x-0 lg:shadow-none ${
                    menuOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <AdminSidebar onNavigate={closeMenu} signOutAdmin={signOutAdmin} />
            </aside>

            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
                    <button
                        type="button"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700"
                        aria-label="Open menu"
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen(true)}
                    >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-slate-900">{pageTitle}</p>
                        <p className="text-[11px] text-slate-500">Demo admin</p>
                    </div>
                </header>
                <DemoBanner />
                <main className="flex-1 overflow-auto p-4 sm:p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export function AdminDashboardHome() {
    return (
        <>
            <h1 className="hidden text-2xl font-bold lg:block">Dashboard</h1>
            <p className="hidden text-sm text-slate-500 lg:block">Platform statistics (sample data).</p>
            <p className="text-sm text-slate-500 lg:hidden">Platform statistics (sample data).</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4">
                <Kpi label="Members" value={adminKpis.members.toLocaleString('en-US')} />
                <Kpi label="Deposits today" value={usd(adminKpis.depositsTodayUsd)} />
                <Kpi label="Pending WD" value={String(adminKpis.withdrawalsPending)} />
                <Kpi label="24h swap" value={usd(adminKpis.swapVolume24h)} />
            </div>
        </>
    );
}

export function AdminSectionScreen() {
    const { section } = useParams();
    const toast = useDemoToast();
    const title = labelForAdminSlug(section);

    return (
        <>
            <nav className="mb-2 text-xs text-slate-500">
                Home / <span className="text-slate-800">{title}</span>
            </nav>
            <h1 className="text-xl font-bold sm:text-2xl">{title}</h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-500">
                Production Orchid screen — demo shows layout, filters, and sample rows. Actions are simulated.
            </p>
            {section === 'member-withdrawals' || section === 'withdrawals' ? (
                <div className="mt-6 overflow-x-auto">
                    <DataTable
                        keyField="id"
                        rows={adminWithdrawals}
                        columns={[
                            { key: 'id', label: 'ID' },
                            { key: 'member', label: 'Member' },
                            { key: 'net', label: 'Net', render: (r) => usd(r.net) },
                            { key: 'status', label: 'Status' },
                        ]}
                    />
                </div>
            ) : null}
            {section === 'swap-transactions' || section === 'race-coin-swaps' ? (
                <div className="mt-6 overflow-x-auto">
                    <DataTable
                        keyField="id"
                        rows={adminSwaps}
                        columns={[
                            { key: 'id', label: 'ID' },
                            { key: 'side', label: 'Side' },
                            { key: 'usdt', label: 'USDT', render: (r) => usd(r.usdt) },
                        ]}
                    />
                </div>
            ) : null}
            {section === 'users' || section === 'team' ? (
                <div className="mt-6 overflow-x-auto">
                    <DataTable
                        keyField="id"
                        rows={adminMembers}
                        columns={[
                            { key: 'name', label: 'Name' },
                            { key: 'code', label: 'Code' },
                            { key: 'balance', label: 'Balance', render: (r) => usd(r.balance) },
                        ]}
                    />
                </div>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-2">
                <button type="button" className="rounded-md bg-[#007bff] px-4 py-2 text-sm font-semibold text-white" onClick={() => toast('Saved (demo).')}>
                    Save changes
                </button>
                <button type="button" className="rounded-md border border-slate-300 px-4 py-2 text-sm" onClick={() => toast('Multisig proposal created (demo).')}>
                    Submit multisig
                </button>
            </div>
        </>
    );
}

function Kpi({ label, value }) {
    return (
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase text-slate-500">{label}</p>
            <p className="mt-2 text-xl font-bold">{value}</p>
        </div>
    );
}