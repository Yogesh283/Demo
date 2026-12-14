import AuthenticatedLayout from '@demo/layouts/DemoAuthenticatedLayout';
import MemberPageShell from '@/Components/Member/MemberPageShell';
import MemberPageHero from '@/Components/Member/MemberPageHero';
import DemoMemberDashboard from '@demo/components/DemoMemberDashboard';
import DemoTxnTable from '@demo/components/DemoTxnTable';
import { useDemoToast } from '@demo/components/DemoToast';
import { pathForRoute } from '@demo/demo/routes';
import { transactionsForIncome } from '@demo/mock/incomeTransactions';
import { PLAN_INCOME_ITEMS } from '@demo/mock/planIncome';
import { leadershipTiers, memberStats, stakes, teamRows } from '@demo/mock/data';
import { race, usd } from '@demo/lib/format';
import { Head } from '@demo/shim/inertia-react';
import { useSearchParams } from 'react-router-dom';
import { useState } from 'react';

function Shell({ title, subtitle, children, showReferralFab = false }) {
    return (
        <AuthenticatedLayout memberSurface="race" showMobileFintechNav showReferralFab={showReferralFab} pageTitle={title}>
            <Head title={title} />
            <MemberPageShell aligned>
                {subtitle ? <MemberPageHero title={title} subtitle={subtitle} /> : null}
                {children}
            </MemberPageShell>
        </AuthenticatedLayout>
    );
}

export function MemberDashboardPage() {
    return (
        <Shell title="Dashboard">
            <DemoMemberDashboard />
        </Shell>
    );
}

const TX_TITLES = {
    participation_rewards: 'Staking Reward Rates',
    community_referrals: 'Community Referrals',
    affiliate_network_roi: 'ROI Sharing',
    community_leadership: 'Community Leadership',
    community_team_rewards: 'Community Team Rewards',
};

export function MemberTransactionsPage() {
    const [params] = useSearchParams();
    const income = params.get('income');
    const title = income ? TX_TITLES[income] ?? 'Income ledger' : 'Total Earnings';
    const rows = transactionsForIncome(income);
    const plan = PLAN_INCOME_ITEMS.find((p) => p.key === income);

    return (
        <Shell title={title} subtitle="Demo transaction history — hover rows for highlight.">
            {plan ? (
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <GlassStat label="Today" value={usd(plan.today)} />
                    <GlassStat label="Total earned" value={usd(plan.total)} />
                    <GlassStat label="Payments" value={String(plan.count)} />
                </div>
            ) : null}
            <div className="mt-6">
                <DemoTxnTable rows={rows} />
            </div>
        </Shell>
    );
}

export function MemberSwapPage() {
    const toast = useDemoToast();
    const [amt, setAmt] = useState('500');
    return (
        <Shell title="Swap" subtitle="Buy DNET with USDT (simulated).">
            <div className="race-glass demo-glass-card mx-auto max-w-lg rounded-2xl border border-cyan-400/25 p-6 backdrop-blur-md">
                <input
                    type="number"
                    value={amt}
                    onChange={(e) => setAmt(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-mono text-white placeholder:text-slate-500"
                />
                <p className="mt-2 text-sm text-slate-400">Receive ≈ {race((Number(amt) || 0) / memberStats.racePriceUsd, 2)}</p>
                <button type="button" className="btn-primary mt-4 w-full" onClick={() => toast('Swap recorded (demo).')}>
                    Execute swap
                </button>
            </div>
        </Shell>
    );
}

export function MemberInvestmentPage() {
    const toast = useDemoToast();
    return (
        <Shell title="Staking" subtitle="Packages — demo stakes and claim actions.">
            <DemoTxnTable
                rows={stakes.map((s) => ({
                    id: s.id,
                    description: `${s.package} · ${s.apy}% APY`,
                    from: `${s.daysLeft} days left`,
                    amount: s.earned,
                    status: 'Active',
                    at: `Principal ${usd(s.principal)}`,
                }))}
            />
            <button type="button" className="btn-primary mt-6" onClick={() => toast('New stake (demo).')}>
                Add stake
            </button>
        </Shell>
    );
}

export function MemberWithdrawalPage() {
    const toast = useDemoToast();
    return (
        <Shell title="Withdrawal" subtitle="Request payout — demo queue.">
            <button type="button" className="btn-primary" onClick={() => toast('Withdrawal queued (demo).')}>
                Submit $100 withdrawal
            </button>
        </Shell>
    );
}

export function MemberWalletPage() {
    return (
        <Shell title="Wallet" subtitle="Balances and deposit preview.">
            <div className="grid gap-4 sm:grid-cols-2">
                <GlassStat label="USDT virtual" value={usd(memberStats.balanceUsd)} />
                <GlassStat label="DNET on-chain (demo)" value={race(memberStats.raceBalance, 2)} />
            </div>
        </Shell>
    );
}

export function MemberTeamPage() {
    return (
        <Shell title="Total Team" subtitle="Downline demo list.">
            <DemoTxnTable
                rows={teamRows.map((r) => ({
                    id: r.code,
                    description: r.name,
                    from: `Level ${r.level}`,
                    amount: r.volume,
                    status: r.status,
                    at: 'Volume USD',
                }))}
            />
        </Shell>
    );
}

export function MemberDirectTeamPage() {
    return (
        <Shell title="Direct Team" subtitle="Personally sponsored members.">
            <DemoTxnTable
                rows={teamRows
                    .filter((r) => r.level === 1)
                    .map((r) => ({
                        id: r.code,
                        description: r.name,
                        from: 'Direct',
                        amount: r.volume,
                        status: r.status,
                        at: 'Business USD',
                    }))}
            />
        </Shell>
    );
}

export function MemberLeadershipPage() {
    return (
        <Shell title="Community Leadership" subtitle="Ranks + demo leadership payouts.">
            <div className="mb-8 grid gap-4 md:grid-cols-2">
                {leadershipTiers.map((t) => (
                    <MotionTier key={t.tier} tier={t} />
                ))}
            </div>
            <DemoTxnTable rows={transactionsForIncome('community_leadership')} />
        </Shell>
    );
}

export function MemberRewardsPage() {
    return (
        <Shell title="Community Team Rewards" subtitle="Team volume bonuses — demo ledger.">
            <DemoTxnTable rows={transactionsForIncome('community_team_rewards')} />
        </Shell>
    );
}

export function MemberProfilePage() {
    return (
        <Shell title="Profile" subtitle="Account snapshot (read-only demo).">
            <GlassStat label="Member ID" value="OD784291" />
        </Shell>
    );
}

export function MemberRaceTokenPage() {
    return <Shell title="Demo coin" subtitle="Token page preview." />;
}

export function MemberIcoPage() {
    return <Shell title="ICO" subtitle="ICO phase UI preview." />;
}

export function MemberAboutPage() {
    const toast = useDemoToast();
    return (
        <Shell title="Support" subtitle="Raise a ticket (simulated).">
            <button type="button" className="btn-primary" onClick={() => toast('Ticket sent (demo).')}>
                Contact support
            </button>
        </Shell>
    );
}

export function MemberLendingPage() {
    return <Shell title="Lending & Borrowing" subtitle="Product preview." />;
}

export function MemberGovernancePage() {
    return <Shell title="Governance" subtitle="Voting preview." />;
}

export function MemberVirtualIncomePage() {
    return (
        <Shell title="Virtual income wallet" subtitle="Compound / withdraw preview.">
            <DemoTxnTable rows={transactionsForIncome('participation_rewards').slice(0, 4)} />
        </Shell>
    );
}

export function MemberSelfHoldPage() {
    return <Shell title="Self Hold" subtitle="Hold rules preview." />;
}

function GlassStat({ label, value }) {
    return (
        <div className="rx-stat-gradient demo-glass-card rounded-2xl border border-cyan-400/20 p-5 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-cyan-400/45">
            <p className="text-[0.65rem] font-bold uppercase tracking-wider text-cyan-300/80">{label}</p>
            <p className="mt-2 font-mono text-xl font-bold text-white">{value}</p>
        </div>
    );
}

function MotionTier({ tier: t }) {
    return (
        <div className="race-glass demo-glass-card rounded-2xl border border-amber-400/25 p-5 backdrop-blur-md transition hover:border-amber-400/50">
            <h3 className="font-bold text-white">{t.tier}</h3>
            <p className="mt-1 text-sm text-slate-400">{t.requirement}</p>
            <p className="mt-2 font-semibold text-amber-300">Bonus {t.bonus}</p>
        </div>
    );
}