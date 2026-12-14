function rows(prefix, label, n = 6) {
    const base = [
        [12.5, 'Completed'],
        [8.2, 'Completed'],
        [25.0, 'Completed'],
        [6.75, 'Completed'],
        [18.4, 'Completed'],
        [4.0, 'Pending'],
        [31.2, 'Completed'],
        [9.99, 'Completed'],
    ];
    return base.slice(0, n).map(([amount, status], i) => ({
        id: `${prefix}-${88400 + i}`,
        description: label,
        amount,
        status,
        at: `2026-12-${String(14 - (i % 5)).padStart(2, '0')} ${9 + i}:${10 + i * 3}`,
        from: i % 2 ? 'System accrual' : 'Member #OD112903',
    }));
}

export const INCOME_TX_BY_KEY = {
    participation_rewards: rows('SR', 'Daily staking ROI'),
    community_referrals: rows('CR', 'Referral bonus L1'),
    affiliate_network_roi: rows('ROI', 'ROI-on-ROI share'),
    community_leadership: rows('CL', 'Leadership rank payout'),
    community_team_rewards: rows('TR', 'Team volume reward'),
    all: rows('ALL', 'Income credit', 10),
};

export function transactionsForIncome(incomeKey) {
    if (!incomeKey) return INCOME_TX_BY_KEY.all;
    return INCOME_TX_BY_KEY[incomeKey] ?? INCOME_TX_BY_KEY.all;
}