import StatCard from '@demo/components/StatCard';
import { incomeBreakdown, memberStats, recentTransactions } from '@demo/mock/data';
import { pct, race, usd } from '@demo/lib/format';
import DataTable from '@demo/components/DataTable';

export default function Dashboard() {
    return (
        <div className="space-y-8 pb-20 lg:pb-0">
            <MotionIntro />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Virtual balance" value={usd(memberStats.balanceUsd)} sub="Available for withdrawal" accent="cyan" />
                <StatCard label="Today's income" value={usd(memberStats.incomeTodayUsd)} sub="+12.4% vs yesterday" accent="mint" />
                <StatCard label="Total earned" value={usd(memberStats.totalIncomeUsd)} sub="Lifetime credits" />
                <StatCard label="DNET holdings" value={race(memberStats.raceBalance, 2)} sub={`@ ${usd(memberStats.racePriceUsd)}`} accent="cyan" />
            </div>
            <div className="grid gap-6 lg:grid-cols-5">
                <InterfaceCard className="lg:col-span-3" title="Income breakdown">
                    <ul className="space-y-3">
                        {incomeBreakdown.map((row) => (
                            <li key={row.label}>
                                <div className="mb-1 flex justify-between text-sm">
                                    <span className="text-white/90">{row.label}</span>
                                    <span className="font-mono text-cyan-300">{usd(row.amount)}</span>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                                        style={{ width: `${row.pct}%` }}
                                    />
                                </div>
                            </li>
                        ))}
                    </ul>
                </InterfaceCard>
                <InterfaceCard className="lg:col-span-2" title="Network snapshot">
                    <dl className="space-y-4 text-sm">
                        <Row k="Direct referrals" v={memberStats.directRefs} />
                        <Row k="Total team" v={memberStats.teamSize} />
                        <Row k="Active stakes" v={memberStats.activeStakes} />
                        <Row k="Staked principal" v={usd(memberStats.stakePrincipalUsd)} />
                        <Row k="Withdrawn to date" v={usd(memberStats.withdrawnUsd)} />
                    </dl>
                </InterfaceCard>
            </div>
            <InterfaceCard title="Recent activity">
                <DataTable
                    keyField="id"
                    columns={[
                        { key: 'id', label: 'ID' },
                        { key: 'type', label: 'Type' },
                        { key: 'amount', label: 'Amount', render: (r) => (
                            <span className={r.amount < 0 ? 'text-rose-400' : 'text-emerald-300'}>
                                {r.amount > 0 ? '+' : ''}
                                {usd(Math.abs(r.amount))} {r.asset}
                            </span>
                        ) },
                        { key: 'status', label: 'Status' },
                        { key: 'at', label: 'When' },
                    ]}
                    rows={recentTransactions}
                />
            </InterfaceCard>
        </div>
    );
}

function Row({ k, v }) {
    return (
        <div className="flex justify-between border-b border-white/[0.06] pb-2">
            <dt className="text-demo-muted">{k}</dt>
            <dd className="font-semibold text-white">{v}</dd>
        </div>
    );
}

function InterfaceCard({ title, children, className = '' }) {
    return (
        <section className={`glass-card p-6 ${className}`}>
            <h2 className="mb-4 font-display text-lg font-bold text-white">{title}</h2>
            {children}
        </section>
    );
}

function MotionIntro() {
    return (
        <div>
            <h2 className="font-display text-2xl font-bold text-white">Dashboard</h2>
            <p className="mt-1 text-sm text-demo-muted">
                Welcome back — portfolio up <span className="text-emerald-400">{pct(8.2)}</span> this month (demo data).
            </p>
        </div>
    );
}