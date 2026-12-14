import { adminMenu, labelForAdminSlug } from '@demo/demo/adminMenu';
import { useAuth } from '@demo/demo/auth';
import { useDemoToast } from '@demo/components/DemoToast';
import { adminKpis, adminMembers, adminSwaps, adminWithdrawals } from '@demo/mock/data';
import { usd } from '@demo/lib/format';
import DemoBanner from '@demo/components/DemoBanner';
import DemoLogo from '@demo/components/DemoLogo';
import DataTable from '@demo/components/DataTable';
import { NavLink, Outlet, useParams } from 'react-router-dom';

export default function OrchidAdminLayout() {
    const { signOutAdmin } = useAuth();
    return (
        <div className="flex min-h-screen bg-[#f8f9fa] text-slate-800">
            <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
                <div className="border-b border-slate-100 px-4 py-4">
                    <DemoLogo className="h-10 w-10" showName nameClassName="text-slate-900" />
                    <p className="mt-1 text-xs text-slate-500">Administration · English</p>
                </div>
                <nav className="flex-1 overflow-y-auto px-2 py-3 text-sm">
                    {adminMenu.map((group) => (
                        <div key={group.title} className="mb-4">
                            <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">{group.title}</p>
                            {group.items.map((item) => (
                                <NavLink
                                    key={item.slug}
                                    to={`/admin/${item.slug}`}
                                    className={({ isActive }) =>
                                        `block rounded-md px-3 py-2 ${isActive ? 'bg-[#007bff] text-white' : 'text-slate-700 hover:bg-slate-100'}`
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
                    onClick={signOutAdmin}
                    className="m-3 rounded-md border border-slate-200 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                    Sign out
                </button>
            </aside>
            <div className="flex min-w-0 flex-1 flex-col">
                <DemoBanner />
                <main className="flex-1 overflow-auto p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export function AdminDashboardHome() {
    return (
        <>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-sm text-slate-500">Platform statistics (sample data).</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-500">
                Production Orchid screen — demo shows layout, filters, and sample rows. Actions are simulated.
            </p>
            {section === 'member-withdrawals' || section === 'withdrawals' ? (
                <div className="mt-6">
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
                <div className="mt-6">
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
                <div className="mt-6">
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