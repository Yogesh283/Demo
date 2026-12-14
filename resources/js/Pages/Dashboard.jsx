import {
    IncomeAnalyticsChart,
    IncomeDistributionDonut,
    PlanIncomeDonut,
    ProfitLossChart,
    RewardsBarChart,
    RoiPerformanceChart,
    TeamGrowthChart,
} from '@/Components/Dashboard/DashboardCharts';
import {
    DashboardQuickActions,
    DashboardWelcomeHeader,
    MarketOverviewPanel,
    RecentTransactionsTable,
    RewardsOverview,
    StakingOverview,
    TeamOverview,
} from '@/Components/Dashboard/DashboardModules';
import {
    Icon3DChart,
    Icon3DCoins,
    Icon3DProfit,
    Icon3DStake,
    Icon3DTrophy,
    Icon3DWallet,
    PremiumStatCard,
} from '@/Components/Dashboard/DashboardVisuals';
import PlanIncomeSection from '@/Components/PlanIncomeSection';
import LiveIncomeTicker from '@/Components/Member/LiveIncomeTicker';
import MemberPageShell from '@/Components/Member/MemberPageShell';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { formatMemberCode } from '@/lib/memberCode';
import { chainIdMatches, readChainIdHex, readEngineMemberState } from '@/lib/web3Engine';
import { getWalletProvider, walletRequest } from '@/lib/web3Wallet';
import CompoundToStakeButton from '@/Components/CompoundToStakeButton';
import { Head, Link, usePage, usePoll } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';

function formatUsd(value) {
    const n = Number(value);
    if (Number.isNaN(n)) return '—';
    return new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(n);
}

function formatUsdt(value) {
    const s = formatUsd(value);
    return s === '—' ? '—' : `${s} USDT`;
}

function formatRaceBalance(value) {
    const n = Number(value);
    if (Number.isNaN(n)) return '—';
    return `${new Intl.NumberFormat(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 4,
    }).format(n)} RACE`;
}

function formatRacePriceUsd(value) {
    const n = Number(value);
    if (Number.isNaN(n)) return '—';
    return new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 4,
        maximumFractionDigits: 4,
    }).format(n);
}

const defaultSummary = {
    balance_usd: '0.00',
    income_buckets: {
        total_usd: '0.00',
        daily_claim_usd: '0.00',
        other_usd: '0.00',
        daily_claim_earned_usd: '0.00',
        other_earned_usd: '0.00',
    },
    race_coin_balance: '0.0000',
    race_coin_price_usd: '0.10',
    race_coin_price_source: '',
    lifetime_credits_usd: '0.00',
    total_income_usd: '0.00',
    today_income_usd: '0.00',
    today_income_count: 0,
    today_income_race: '0.0000',
    today_label: '',
    daily_claims: {
        items: [],
        compounds: [],
        count: 0,
        total_race: '0',
        total_value_now_usd: '0',
        total_value_claim_usd: '0',
        rate_usd: '0',
        today_count: 0,
        today_race: '0',
        today_value_now_usd: '0',
        today_value_claim_usd: '0',
        today_label: '',
    },
    principal_invested_usd: '0.00',
    active_principal_usd: '0.00',
    active_package_locked: true,
    roi_paid_usd: '0.00',
    active_investments: 0,
    income_by_type: {},
    plan_income: [],
    income_entries: [],
    income_payout_count: 0,
    recent_ledger: [],
    direct_referrals: 0,
    team_size: 0,
    total_team_business_usd: '0.00',
    total_withdrawn_usd: '0.00',
    total_withdrawn_race: '0.0000',
    total_withdrawn_count: 0,
    income_pct: {
        total: '+0.00%',
        direct: '+0.00%',
        matching: '+0.00%',
        roi: '+0.00%',
        other: '+0.00%',
    },
    commission_breakdown: [],
    monthly_income_series: [],
    team_growth_series: [],
    network_preview: {},
};

function DpCard({ className = '', children, hover = true }) {
    return (
        <div
            className={`race-glass relative overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#0a1020]/55 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.55)] ${
                hover ? 'transition duration-200 hover:border-cyan-400/25 hover:shadow-[0_16px_48px_-16px_rgba(34,211,238,0.12)]' : ''
            } ${className}`}
        >
            <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent" />
            {children}
        </div>
    );
}

function DailyEarningCard({ amountUsd, count, dateLabel, dailyClaims, virtualCompound = null }) {
    const hasEarnings = Number(amountUsd) > 0;
    const claims = dailyClaims ?? {};
    const todayClaimCount = Number(claims.today_count ?? 0);
    const stakingUsd = Number(claims.today_value_claim_usd ?? 0);
    const hasStakingToday = stakingUsd > 0 || todayClaimCount > 0;

    return (
        <DpCard className="border-emerald-400/20 bg-gradient-to-br from-emerald-500/[0.08] via-[#0a1020]/80 to-cyan-500/[0.06] p-5 sm:p-6">
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-emerald-300">Daily earning</p>
                    <p className="mt-1 text-xs font-medium text-slate-400">
                        Total income today · all 6 reward types · {dateLabel || 'Today'}
                    </p>
                    <p
                        className={`mt-3 font-mono text-3xl font-extrabold tracking-tight sm:text-4xl ${
                            hasEarnings || hasStakingToday ? 'text-emerald-400' : 'text-slate-500'
                        }`}
                    >
                        {formatUsd(amountUsd)}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                        {count > 0
                            ? `${count} credit${count === 1 ? '' : 's'} today · staking + referrals + ROI share + leadership + team + other`
                            : 'No income credited yet today'}
                    </p>

                    <div className="mt-4 rounded-xl border border-emerald-400/25 bg-emerald-500/[0.06] px-3 py-3">
                        <p className="text-[0.65rem] font-bold uppercase tracking-wider text-emerald-200">
                            Staking income today
                        </p>
                        <p
                            className={`mt-1 font-mono text-xl font-extrabold ${
                                hasStakingToday ? 'text-emerald-400' : 'text-slate-500'
                            }`}
                        >
                            {hasStakingToday ? '+' : ''}
                            {formatUsdt(claims.today_value_claim_usd ?? 0)}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                            {todayClaimCount > 0
                                ? `${todayClaimCount} staking claim${todayClaimCount === 1 ? '' : 's'} (USD)`
                                : 'No staking claim yet today — appears after you claim or mint'}
                        </p>
                        {(claims.compounds ?? []).length > 0 ? (
                            <p className="mt-2 border-t border-violet-400/20 pt-2 text-[11px] font-semibold text-violet-300">
                                {(claims.compounds ?? []).length} compound
                                {(claims.compounds ?? []).length === 1 ? '' : 's'} today — listed under Staking
                            </p>
                        ) : null}
                    </div>
                </div>
                <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-end">
                    <div className="flex h-14 w-14 items-center justify-center self-start rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-400 shadow-sm sm:self-auto">
                        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                    </div>
                    {virtualCompound?.can_compound ? (
                        <CompoundToStakeButton
                            availableUsd={virtualCompound.available_usd}
                            lastStake={virtualCompound.last_stake}
                            className="inline-flex w-full items-center justify-center rounded-xl border border-violet-300 bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-violet-500 disabled:opacity-60"
                        />
                    ) : null}
                    <Link
                        href={route('transactions')}
                        className="inline-flex items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-200 shadow-sm transition hover:bg-emerald-500/20"
                    >
                        View earnings ledger →
                    </Link>
                </div>
            </div>
        </DpCard>
    );
}

function GlassMetricCard({ title, value, valueClassName = 'text-[#0F172A]', raceLine, sub, icon, tintClass }) {
    return (
        <DpCard className="p-4 sm:p-5">
            <div className="relative flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                    <p className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-500">{title}</p>
                    <p className={`mt-2 break-words font-mono text-lg font-bold tracking-tight sm:text-xl ${valueClassName}`}>
                        {value}
                    </p>
                    {raceLine ? (
                        <p className="mt-0.5 font-mono text-[11px] font-semibold text-sky-700">{raceLine}</p>
                    ) : null}
                    {sub ? <p className="mt-1 text-xs font-semibold text-emerald-600">{sub}</p> : null}
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-sky-200/50 bg-gradient-to-br from-sky-50 to-white text-[#2563EB] shadow-[0_0_20px_rgba(56,189,248,0.25)]">
                    {icon}
                </div>
            </div>
        </DpCard>
    );
}

function useReferralLink() {
    const { user } = usePage().props.auth;
    return useMemo(() => {
        if (!user?.referral_code || typeof window === 'undefined') {
            return null;
        }
        return `${window.location.origin}/register?join_code=${encodeURIComponent(user.referral_code)}`;
    }, [user?.referral_code]);
}

function ReferralLinkCopyCard() {
    const { user } = usePage().props.auth;
    const referralLink = useReferralLink();
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        if (!referralLink) return;
        await navigator.clipboard.writeText(referralLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const code = user?.referral_code ? String(user.referral_code).toUpperCase() : null;

    return (
        <DpCard className="p-4 sm:p-5">
            <div className="relative flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300 sm:text-[11px]">Referral</p>
                    <h3 className="mt-1 font-poppins text-lg font-bold text-white sm:text-xl">Your referral link</h3>
                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                        Copy the link below and share it with friends — they can sign up using your join code.
                    </p>
                </div>
            </div>
            {code ? (
                <p className="mt-2 font-mono text-xs font-semibold text-slate-400">
                    Join code: <span className="text-cyan-300">{code}</span>
                </p>
            ) : null}
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-stretch">
                <div className="relative min-w-0 flex-1">
                    <input
                        type="text"
                        readOnly
                        value={referralLink ?? '—'}
                        className="w-full truncate rounded-xl border border-[#2563EB]/35 bg-[#0F172A]/80 px-3 py-3 pr-3 font-mono text-[11px] text-slate-100 shadow-inner outline-none ring-0 sm:text-xs"
                        aria-label="Referral link"
                    />
                </div>
                <button
                    type="button"
                    disabled={!referralLink}
                    onClick={copy}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-sky-200/70 bg-gradient-to-r from-[#2563EB] to-[#38BDF8] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_28px_-6px_rgba(37,99,235,0.45)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70 sm:min-w-[8.5rem]"
                >
                    <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.75 5.25H18A2.25 2.25 0 0120.25 7.5v12a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 19.5V7.5A2.25 2.25 0 016 5.25h2.25m9-3H9A2.25 2.25 0 006.75 4.5v15a2.25 2.25 0 002.25 2.25h9a2.25 2.25 0 002.25-2.25V4.5A2.25 2.25 0 0015.75 2.25z"
                        />
                    </svg>
                    {copied ? 'Copied!' : 'Copy'}
                </button>
            </div>
        </DpCard>
    );
}

function RoyaltyHexIcon({ children }) {
    return (
        <span className="relative flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full drop-shadow-[0_4px_14px_rgba(37,99,235,0.5)]" aria-hidden>
                <polygon
                    points="50,4 91,27 91,73 50,96 9,73 9,27"
                    fill="url(#royaltyHexFill)"
                    stroke="#3B82F6"
                    strokeWidth="3"
                />
            </svg>
            <span className="relative text-sky-100">{children}</span>
        </span>
    );
}

function RoyaltyInfoRow({ icon, title, children }) {
    return (
        <div className="relative flex gap-3 rounded-2xl border border-sky-500/25 bg-white/[0.04] p-4 backdrop-blur-sm sm:gap-4 sm:p-5">
            <RoyaltyHexIcon>{icon}</RoyaltyHexIcon>
            <div className="min-w-0 flex-1">
                <h4 className="font-poppins text-sm font-extrabold uppercase tracking-wide text-amber-300 sm:text-base">
                    {title}
                </h4>
                <div className="mt-1.5 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-[13px]">{children}</div>
            </div>
        </div>
    );
}

function RoyaltyCheck({ children }) {
    return (
        <p className="flex gap-2">
            <svg className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            <span>{children}</span>
        </p>
    );
}

function RoyaltyAchievementShowcase() {
    return (
        <section className="relative overflow-hidden rounded-[1.5rem] border border-amber-400/30 bg-gradient-to-b from-[#0a1230] via-[#0a1838] to-[#060d24] p-5 shadow-[0_24px_60px_-16px_rgba(4,10,30,0.8)] sm:p-8">
            <svg width="0" height="0" className="absolute" aria-hidden>
                <defs>
                    <linearGradient id="royaltyHexFill" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#0f2a5e" />
                        <stop offset="100%" stopColor="#0a1838" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="pointer-events-none absolute -left-16 top-10 h-48 w-48 rounded-full bg-sky-500/15 max-lg:hidden" aria-hidden />
            <div className="pointer-events-none absolute -right-16 bottom-10 h-48 w-48 rounded-full bg-amber-500/10 max-lg:hidden" aria-hidden />

            <div className="relative text-center">
                <h2 className="font-poppins text-3xl font-black leading-none tracking-tight sm:text-5xl">
                    <span className="bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">ROYALTY </span>
                    <span className="bg-gradient-to-b from-amber-200 to-amber-500 bg-clip-text text-transparent">
                        ACHIEVEMENT
                    </span>
                </h2>
                <div className="mx-auto mt-4 inline-flex items-baseline gap-1.5 rounded-2xl border-2 border-amber-400/70 bg-[#0a1838]/80 px-6 py-2.5 shadow-[0_0_30px_rgba(245,158,11,0.35),inset_0_0_20px_rgba(245,158,11,0.12)] sm:px-8 sm:py-3">
                    <span className="font-poppins text-3xl font-black text-amber-300 drop-shadow-[0_0_12px_rgba(245,158,11,0.6)] sm:text-5xl">
                        $5000
                    </span>
                    <span className="font-poppins text-base font-bold text-slate-200 sm:text-xl">/month*</span>
                </div>
            </div>

            <div className="relative mt-6 space-y-3 sm:mt-8 sm:space-y-4">
                <RoyaltyInfoRow
                    title="Royalty Qualification"
                    icon={
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.09 9.09 0 003.741-.479 3 3 0 00-4.682-2.72M6.34 15.52a3 3 0 00-4.682 2.72 9.094 9.094 0 003.742.479m0 0a9 9 0 006.72 0m-6.72 0v.278a3 3 0 006.72 0v-.278m0 0a9.09 9.09 0 003.742.479m-3.742-.479a3 3 0 016.72 0M12 12a3 3 0 100-6 3 3 0 000 6z" />
                        </svg>
                    }
                >
                    <p>
                        Participants who have successfully achieved Leadership Rank 11 and subsequently have a direct team
                        member also achieve Leadership Rank 11 may transition from the Community Leadership Reward Program
                        to the Royalty Achievement Program, subject to the applicable program rules.
                    </p>
                    <p>
                        Upon qualification, Community Leadership Reward eligibility for the participant will cease, and
                        Royalty Achievement eligibility may commence.
                    </p>
                </RoyaltyInfoRow>

                <RoyaltyInfoRow
                    title="Royalty Eligibility Requirements"
                    icon={
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
                        </svg>
                    }
                >
                    <p className="font-semibold text-slate-200">To remain eligible for the Royalty Achievement Program:</p>
                    <RoyaltyCheck>
                        Both the participant and the qualified Rank 11 team member must continuously maintain a minimum
                        cumulative team volume of <strong className="text-amber-300">USD 10,000,000</strong> each, in
                        accordance with the program requirements.
                    </RoyaltyCheck>
                    <RoyaltyCheck>
                        All eligibility criteria, compliance requirements, and governance policies must remain satisfied.
                    </RoyaltyCheck>
                </RoyaltyInfoRow>

                <RoyaltyInfoRow
                    title="Royalty Recognition"
                    icon={
                        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M5 16L3 6l5.5 4L12 4l3.5 6L21 6l-2 10H5zm0 2h14v2H5v-2z" />
                        </svg>
                    }
                >
                    <p>
                        Eligible participants who continue to satisfy the Royalty Achievement criteria may qualify for a
                        royalty allocation of up to <strong className="text-amber-300">USD 5,000</strong> per month,
                        subject to the approved program framework, treasury availability, governance policies, and ongoing
                        eligibility verification.
                    </p>
                </RoyaltyInfoRow>

                <RoyaltyInfoRow
                    title="Important Notice"
                    icon={
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                        </svg>
                    }
                >
                    <p>
                        Royalty allocations are subject to periodic validation and compliance with all applicable program
                        rules. Eligibility may be reviewed, updated, or discontinued in accordance with the governance
                        framework and operational policies of the RACE Network ecosystem.
                    </p>
                </RoyaltyInfoRow>
            </div>

            <div className="relative mt-6 flex justify-center">
                <Link
                    href={route('leadership')}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-6 py-3 text-sm font-extrabold text-[#0a1230] shadow-[0_10px_30px_-8px_rgba(245,158,11,0.6)] transition hover:brightness-105"
                >
                    View Leadership & Royalty →
                </Link>
            </div>
        </section>
    );
}

function useDashboardActivation(serverActivation) {
    const page = usePage();
    const user = page.props.auth?.user;
    const web3 = page.props.blockchain?.web3 ?? {};
    const blockchainOnly = Boolean(page.props.blockchain?.blockchain_only);
    const enabled = Boolean(web3.enabled);
    const engineContract = web3.engine_contract || web3.contract || '';
    const expectedChainId = Number(web3.chain_id || 56);
    const profileWallet = user?.wallet_address ?? '';

    const [chain, setChain] = useState({
        loading: enabled && Boolean(engineContract),
        error: null,
        participationActive: false,
    });
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        if (!enabled || !engineContract) {
            setChain({ loading: false, error: null, participationActive: false });
            return undefined;
        }

        let cancelled = false;

        (async () => {
            setChain((prev) => ({ ...prev, loading: true, error: null }));

            let walletAddress = profileWallet;
            try {
                const accounts = getWalletProvider()
                    ? await walletRequest({ method: 'eth_accounts' })
                    : [];
                if (accounts?.[0]) {
                    walletAddress = accounts[0];
                }
            } catch {
                /* keep profile wallet */
            }

            if (!walletAddress) {
                if (cancelled) return;
                setChain({ loading: false, error: blockchainOnly ? 'connect' : null, participationActive: false });
                return;
            }

            const chainId = await readChainIdHex();
            if (cancelled) return;

            if (chainId && !chainIdMatches(chainId, expectedChainId)) {
                setChain({ loading: false, error: 'network', participationActive: false });
                return;
            }

            try {
                const state = await readEngineMemberState({ walletAddress, engineContract });
                if (cancelled) return;
                setChain({ loading: false, error: null, participationActive: Boolean(state.participationActive) });
            } catch {
                if (cancelled) return;
                setChain({ loading: false, error: 'rpc', participationActive: false });
            }
        })();

        const bump = () => setRefreshKey((n) => n + 1);
        const provider = getWalletProvider();
        provider?.on?.('chainChanged', bump);
        provider?.on?.('accountsChanged', bump);

        return () => {
            cancelled = true;
            provider?.removeListener?.('chainChanged', bump);
            provider?.removeListener?.('accountsChanged', bump);
        };
    }, [enabled, engineContract, profileWallet, expectedChainId, blockchainOnly, refreshKey]);

    return useMemo(() => {
        const base = { ...(serverActivation ?? {}) };

        if (!enabled) {
            return { ...base, loading: false, banner: null };
        }

        if (chain.loading) {
            return {
                ...base,
                loading: true,
                banner: null,
                member_status: 'loading',
                member_status_label: 'Loading…',
                id_status: 'loading',
                id_status_label: 'Loading…',
                participation_status: 'loading',
                participation_status_label: 'Loading…',
                income_eligibility_label: 'Confirming wallet status…',
                next_step: 'none',
            };
        }

        if (chain.error === 'connect') {
            return { ...base, loading: false, banner: 'connect' };
        }
        if (chain.error === 'network') {
            return { ...base, loading: false, banner: 'network' };
        }
        if (chain.error === 'rpc' && blockchainOnly) {
            return {
                ...base,
                loading: false,
                banner: 'rpc',
                member_status: 'unknown',
                member_status_label: '—',
                id_status: 'unknown',
                id_status_label: '—',
                participation_status: 'unknown',
                participation_status_label: '—',
                income_eligibility_label: 'Could not confirm wallet status. Try again shortly.',
                next_step: 'none',
            };
        }

        // Engine.participate sets on-chain participationActive. Wallet/Pancake RACE stakes
        // do not — Laravel activates those on StakeOpened. Trust server when already active
        // (or when an open stake/investment record exists) so blockchain_only never forces Pending.
        const serverActive =
            base.id_status === 'active' ||
            base.participation_status === 'active' ||
            base.member_status === 'active' ||
            base.has_open_stake === true;

        if (chain.participationActive || serverActive) {
            return {
                ...base,
                loading: false,
                banner: null,
                member_status: 'active',
                member_status_label: 'Active',
                id_status: 'active',
                id_status_label: 'Activated',
                participation_status: 'active',
                participation_status_label: 'Active',
                income_eligibility: 'full',
                income_eligibility_label: 'Full program enabled',
                next_step: 'none',
            };
        }

        if (blockchainOnly) {
            return {
                ...base,
                loading: false,
                banner: null,
                member_status: 'inactive',
                member_status_label: 'Inactive',
                id_status: 'pending',
                id_status_label: 'Pending',
                participation_status: 'inactive',
                participation_status_label: 'Inactive',
                income_eligibility: 'participation_pending',
                income_eligibility_label: 'Add $50+ staking for full program incomes',
                next_step: 'participation',
            };
        }

        return { ...base, loading: false, banner: chain.error === 'rpc' ? 'rpc-soft' : null };
    }, [serverActivation, enabled, blockchainOnly, chain]);
}

function MemberActivationStatusCard({ activation, memberNumber, isTestnet = false }) {
    const a = activation ?? {};
    const memberLabel = formatMemberCode(memberNumber, { withHash: true });
    const idActive = a.id_status === 'active';
    const loading = a.loading || a.member_status === 'loading';
    const statusClass = (ok) => {
        if (loading) {
            return 'border-slate-500/50 bg-slate-900/80 text-slate-200';
        }
        return ok
            ? 'border-emerald-400/60 bg-emerald-950/50 text-emerald-100'
            : 'border-amber-400/70 bg-amber-950/50 text-amber-100';
    };

    const chip = (ok, label, value) => (
        <span
            className={`inline-flex min-w-0 items-center gap-1.5 rounded-lg border px-2 py-1 ${statusClass(ok)}`}
            title={`${label}: ${value}`}
        >
            <span className="shrink-0 text-[9px] font-bold uppercase tracking-wide opacity-80">{label}</span>
            <span className="truncate text-xs font-bold">{value}</span>
        </span>
    );

    return (
        <DpCard
            className="!p-2.5 sm:!p-3 ring-1 ring-[#2563EB]/30 !bg-gradient-to-br !from-sky-50/80 !to-white shadow-sm"
            hover={false}
        >
            <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-[#2563EB] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                    Activation
                </span>
                {chip(a.member_status === 'active', 'Member', a.member_status_label ?? '—')}
                {chip(a.participation_status === 'active', 'Staking', a.participation_status_label ?? '—')}
                {chip(
                    idActive,
                    'ID',
                    `${memberLabel} · ${a.id_status_label ?? (idActive ? 'Activated' : 'Pending')}`,
                )}
                <span className="text-[11px] text-slate-500">
                    {loading
                        ? 'Confirming…'
                        : idActive
                          ? a.income_eligibility_label
                          : 'Stake $50+ to activate ID'}
                </span>
                {a.next_step === 'participation' && !loading ? (
                    <Link
                        href={route('investment')}
                        className="ml-auto inline-flex items-center rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700"
                    >
                        Stake $50+
                    </Link>
                ) : null}
            </div>

            {a.banner === 'connect' ? (
                <p className="mt-1.5 text-[11px] font-semibold text-sky-800">Connect wallet to confirm status.</p>
            ) : null}
            {a.banner === 'network' ? (
                <p className="mt-1.5 text-[11px] font-semibold text-amber-800">
                    {isTestnet ? 'Switch to BSC Testnet (97)' : 'Switch to BNB Smart Chain'}
                </p>
            ) : null}
            {a.banner === 'rpc' || a.banner === 'rpc-soft' ? (
                <p className="mt-1.5 text-[11px] font-semibold text-slate-600">Network slow — status will refresh.</p>
            ) : null}
        </DpCard>
    );
}

export default function Dashboard({
    summary: summaryProp = {},
    memberActivation: memberActivationProp,
    stake_auto_claim_live = false,
    virtual_compound = { available_usd: '0.00', can_compound: false, stake_index: null, last_stake: null },
    held_ico = { count: 0, race: '0.0000' },
}) {
    const page = usePage();
    const { user } = page.props.auth;
    const isTestnet = Boolean(page.props.blockchain?.is_testnet);
    const memberActivation = useDashboardActivation(memberActivationProp ?? page.props.memberActivation ?? {});
    const summary = { ...defaultSummary, ...summaryProp };
    const displayName = user?.name?.trim() || 'Member';
    const buckets = { ...defaultSummary.income_buckets, ...(summary.income_buckets || {}) };

    usePoll(
        120000,
        { only: ['summary', 'stake_auto_claim_live', 'virtual_compound'] },
        { preserveScroll: true, preserveState: true },
    );

    const incomeSpark = useMemo(
        () => (summary.monthly_income_series ?? []).map((r) => Number(r.total_usd) || 0),
        [summary.monthly_income_series],
    );

    const portfolioValueUsd = useMemo(() => {
        const balance = Number(summary.balance_usd) || 0;
        const active = Number(summary.active_principal_usd) || 0;
        const raceUsd =
            (Number(summary.race_coin_balance) || 0) * (Number(summary.race_coin_price_usd) || 0);
        return balance + active + raceUsd;
    }, [summary.balance_usd, summary.active_principal_usd, summary.race_coin_balance, summary.race_coin_price_usd]);

    const typeLabels = page.props.incomeHub?.type_labels ?? {};

    const memberCode = user?.member_number ? formatMemberCode(user.member_number) : null;

    return (
        <AuthenticatedLayout pageTitle="Dashboard" memberSurface="race" showMobileFintechNav mobileFintechPageTitle="Dashboard" showReferralFab>
            <Head title="Dashboard" />

            <MemberPageShell particles className="rx-dash-trading space-y-5 sm:space-y-6">
                    <LiveIncomeTicker />
                    <DashboardWelcomeHeader displayName={displayName} memberCode={memberCode} activation={memberActivation} />

                    <MemberActivationStatusCard
                        activation={memberActivation}
                        memberNumber={user?.member_number}
                        isTestnet={isTestnet}
                    />

                    <DashboardQuickActions />

                    {Number(held_ico?.count) > 0 ? (
                        <div className="race-glass rounded-2xl border border-amber-400/35 bg-amber-500/[0.08] p-4 sm:p-5">
                            <p className="text-xs font-semibold uppercase tracking-wide text-amber-200">ICO stake pending</p>
                            <p className="mt-1 text-sm text-slate-300">
                                You have {held_ico.count} ICO purchase
                                {Number(held_ico.count) === 1 ? '' : 's'} waiting — create the on-chain stake to activate.
                            </p>
                            <Link
                                href={route('ico')}
                                className="mt-3 inline-flex min-h-[2.75rem] items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white hover:brightness-110"
                            >
                                Open ICO — Create Your Stake
                            </Link>
                        </div>
                    ) : null}

                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6 xl:gap-4">
                        <PremiumStatCard
                            title="Total portfolio"
                            value={formatUsd(portfolioValueUsd)}
                            sub="Balance + active principal + RACE at swap price"
                            trend={summary.income_pct?.total}
                            sparkValues={incomeSpark}
                            accent="from-cyan-400/30 to-blue-600/20"
                            borderGlow="border-cyan-400/25"
                            icon={<Icon3DWallet />}
                            delay={0}
                        />
                        <PremiumStatCard
                            title="Total investment"
                            value={formatUsd(summary.principal_invested_usd)}
                            sub={`Active ${formatUsd(summary.active_principal_usd)}`}
                            trend={summary.income_pct?.matching}
                            sparkValues={incomeSpark}
                            accent="from-indigo-500/30 to-violet-600/20"
                            borderGlow="border-indigo-400/25"
                            icon={<Icon3DStake />}
                            delay={0.04}
                        />
                        <PremiumStatCard
                            title="Total ROI"
                            value={formatUsd(summary.roi_paid_usd)}
                            sub="ROI paid on your book"
                            trend={summary.income_pct?.roi}
                            sparkValues={incomeSpark}
                            accent="from-violet-500/30 to-purple-600/20"
                            borderGlow="border-violet-400/25"
                            icon={<Icon3DChart />}
                            delay={0.08}
                        />
                        <PremiumStatCard
                            title="Today's profit"
                            value={formatUsd(summary.today_income_usd)}
                            sub={
                                summary.today_income_count > 0
                                    ? `${summary.today_income_count} credit${summary.today_income_count === 1 ? '' : 's'} · ${summary.today_label || 'Today'}`
                                    : summary.today_label || 'Today'
                            }
                            trend={summary.income_pct?.roi}
                            sparkValues={incomeSpark.slice(-7)}
                            accent="from-emerald-400/30 to-lime-600/20"
                            borderGlow="border-emerald-400/25"
                            icon={<Icon3DProfit />}
                            delay={0.12}
                        />
                        <PremiumStatCard
                            title="Lifetime earnings"
                            value={formatUsd(summary.total_income_usd ?? summary.lifetime_credits_usd)}
                            sub={`${summary.income_payout_count ?? 0} payouts recorded`}
                            trend={summary.income_pct?.direct}
                            sparkValues={incomeSpark}
                            accent="from-amber-400/25 to-orange-600/15"
                            borderGlow="border-amber-400/20"
                            icon={<Icon3DTrophy />}
                            delay={0.16}
                        />
                        <PremiumStatCard
                            title="Available balance"
                            value={formatUsdt(summary.balance_usd)}
                            sub={`Daily ${formatUsdt(buckets.daily_claim_usd)} · Other ${formatUsdt(buckets.other_usd)}`}
                            sparkValues={incomeSpark}
                            accent="from-sky-400/30 to-cyan-600/20"
                            borderGlow="border-sky-400/25"
                            icon={<Icon3DCoins />}
                            delay={0.2}
                        />
                    </div>

                    <MarketOverviewPanel
                        racePriceUsd={summary.race_coin_price_usd}
                        priceSource={summary.race_coin_price_source}
                        sparkValues={incomeSpark}
                    />

                    <RoiPerformanceChart monthlySeries={summary.monthly_income_series} summary={summary} />

                    <div className="grid gap-4 lg:grid-cols-2">
                        <ProfitLossChart monthlySeries={summary.monthly_income_series} />
                        <PlanIncomeDonut planIncome={summary.plan_income} />
                    </div>

                    <div className="grid gap-4 lg:grid-cols-5">
                        <div className="lg:col-span-3">
                            <IncomeAnalyticsChart monthlySeries={summary.monthly_income_series} />
                        </div>
                        <div className="lg:col-span-2">
                            <IncomeDistributionDonut commissionBreakdown={summary.commission_breakdown} />
                        </div>
                    </div>

                    <div className="grid gap-4 lg:grid-cols-2">
                        <RewardsBarChart planIncome={summary.plan_income} />
                        <TeamGrowthChart teamSeries={summary.team_growth_series} />
                    </div>

                    <div className="grid gap-4 lg:grid-cols-2">
                        <StakingOverview summary={summary} />
                        <TeamOverview summary={summary} />
                    </div>

                    <RewardsOverview summary={summary} buckets={buckets} />

                    <DailyEarningCard
                        amountUsd={summary.today_income_usd}
                        count={summary.today_income_count ?? 0}
                        dateLabel={summary.today_label}
                        dailyClaims={summary.daily_claims}
                        virtualCompound={virtual_compound}
                    />

                    <ReferralLinkCopyCard />
                    <RecentTransactionsTable rows={summary.recent_ledger} typeLabels={typeLabels} />

                    <PlanIncomeSection
                        planIncome={summary.plan_income}
                        totalIncomeUsd={summary.total_income_usd}
                        incomeEntries={summary.income_entries}
                        dailyClaims={summary.daily_claims}
                        virtualCompound={virtual_compound}
                        animate={false}
                    >
                        <RoyaltyAchievementShowcase />
                    </PlanIncomeSection>
            </MemberPageShell>
        </AuthenticatedLayout>
    );
}
