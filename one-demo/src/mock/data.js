export const demoUser = {
    name: 'Alex Morgan',
    email: 'demo@onedemo.app',
    memberCode: 'OD784291',
    wallet: '0x742d…9f3a',
    rank: 'Gold Leader',
    kyc: 'Verified',
};

export const memberStats = {
    balanceUsd: 2847.52,
    incomeTodayUsd: 42.18,
    totalIncomeUsd: 12840.55,
    stakePrincipalUsd: 5000,
    activeStakes: 3,
    teamSize: 48,
    directRefs: 12,
    raceBalance: 18420.5521,
    racePriceUsd: 0.1245,
    withdrawnUsd: 3200,
    roiTodayPct: 2.34,
    portfolioChangePct: 12.8,
    apyHighlight: 18.5,
};

export const incomeBreakdown = [
    { label: 'Staking rewards', amount: 4820.12, pct: 38 },
    { label: 'Community referrals', amount: 2910.4, pct: 23 },
    { label: 'ROI sharing', amount: 2104.88, pct: 16 },
    { label: 'Team rewards', amount: 1680.0, pct: 13 },
    { label: 'Leadership royalty', amount: 1325.15, pct: 10 },
];

export const recentTransactions = [
    {
        id: 'TX-98421',
        type: 'Staking reward',
        amount: 18.42,
        asset: 'USDT',
        status: 'Completed',
        at: '2026-12-14 09:12',
    },
    {
        id: 'TX-98408',
        type: 'Withdrawal',
        amount: -250,
        asset: 'USDT',
        status: 'Completed',
        at: '2026-12-13 16:40',
    },
    {
        id: 'TX-98390',
        type: 'Swap buy',
        amount: 1200,
        asset: 'DNET',
        status: 'Completed',
        at: '2026-12-12 11:05',
    },
    {
        id: 'TX-98371',
        type: 'Direct referral',
        amount: 25,
        asset: 'USDT',
        status: 'Completed',
        at: '2026-12-11 08:22',
    },
];

export const stakes = [
    { id: 'STK-01', package: 'Pro 180d', principal: 2000, apy: 18, earned: 412.5, daysLeft: 94 },
    { id: 'STK-02', package: 'Core 90d', principal: 1500, apy: 14, earned: 198.2, daysLeft: 41 },
    { id: 'STK-03', package: 'Flex 30d', principal: 1500, apy: 9, earned: 44.1, daysLeft: 12 },
];

export const teamRows = [
    { name: 'Jordan Lee', code: 'OD112903', level: 1, volume: 4200, status: 'Active' },
    { name: 'Sam Rivera', code: 'OD338201', level: 1, volume: 2800, status: 'Active' },
    { name: 'Taylor Kim', code: 'OD449102', level: 2, volume: 1900, status: 'Active' },
    { name: 'Casey Brown', code: 'OD551887', level: 2, volume: 850, status: 'Pending' },
];

export const leadershipTiers = [
    { tier: 'Silver', requirement: '$5,000 team volume', bonus: '3%', you: true },
    { tier: 'Gold', requirement: '$25,000 team volume', bonus: '5%', you: true },
    { tier: 'Platinum', requirement: '$100,000 team volume', bonus: '8%', you: false },
    { tier: 'Diamond', requirement: '$500,000 team volume', bonus: '12%', you: false },
];

export const adminKpis = {
    members: 2840,
    activeToday: 412,
    depositsTodayUsd: 89420,
    withdrawalsPending: 17,
    swapVolume24h: 124800,
    treasuryRace: 4200000,
};

export const adminMembers = [
    { id: 1001, name: 'Alex Morgan', code: 'OD784291', balance: 2847.52, team: 48, status: 'Active' },
    { id: 1002, name: 'Jordan Lee', code: 'OD112903', balance: 1204.0, team: 22, status: 'Active' },
    { id: 1003, name: 'Sam Rivera', code: 'OD338201', balance: 890.4, team: 15, status: 'Active' },
    { id: 1004, name: 'Morgan Quinn', code: 'OD992104', balance: 0, team: 0, status: 'Suspended' },
];

export const adminWithdrawals = [
    { id: 'WD-4421', member: 'OD784291', gross: 300, net: 270, status: 'Pending', at: '2026-12-14 08:10' },
    { id: 'WD-4418', member: 'OD112903', gross: 150, net: 135, status: 'Approved', at: '2026-12-14 07:55' },
    { id: 'WD-4402', member: 'OD338201', gross: 500, net: 450, status: 'Paid', at: '2026-12-13 19:20' },
];

export const adminSwaps = [
    { id: 'SW-8812', side: 'Buy', race: 12000, usdt: 1494, wallet: '0x742d…9f3a', at: '2026-12-14 09:00' },
    { id: 'SW-8801', side: 'Sell', race: 5000, usdt: 618, wallet: '0x91ac…2b11', at: '2026-12-14 08:42' },
];