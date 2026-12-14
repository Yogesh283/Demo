import StatCard from '@demo/components/StatCard';
import { adminKpis } from '@demo/mock/data';
import { usd } from '@demo/lib/format';

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-display text-2xl font-bold text-white">Admin dashboard</h1>
                <p className="mt-1 text-sm text-slate-400">Demo Network · read-only sample metrics</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <StatCard label="Total members" value={adminKpis.members.toLocaleString('en-US')} sub={`${adminKpis.activeToday} active today`} />
                <StatCard label="Deposits today" value={usd(adminKpis.depositsTodayUsd)} accent="mint" />
                <StatCard label="Pending withdrawals" value={adminKpis.withdrawalsPending} accent="cyan" />
                <StatCard label="24h swap volume" value={usd(adminKpis.swapVolume24h)} />
                <StatCard label="Treasury DNET" value={adminKpis.treasuryRace.toLocaleString('en-US')} sub="Demo ledger" accent="violet" />
            </div>
            <section className="rounded-2xl border border-slate-700/50 bg-slate-900/50 p-6">
                <h2 className="font-display text-lg font-bold text-white">Operations note</h2>
                <p className="mt-2 text-sm text-slate-400">
                    This admin console is a static English preview. Approve, pause, and multisig actions are not connected to any server.
                </p>
            </section>
        </div>
    );
}