/** Mirrors Orchid PlatformProvider menu (English). */
export const adminMenu = [
    {
        title: 'Watch',
        items: [{ slug: 'watch-home', label: 'Watch Panel' }],
    },
    {
        title: 'Navigation',
        items: [{ slug: 'dashboard', label: 'Dashboard' }],
    },
    {
        title: 'Blockchain',
        items: [
            { slug: 'blockchain-overview', label: 'All contracts & reports' },
            { slug: 'blockchain-stakes', label: 'On-chain stakes' },
            { slug: 'contracts-watch', label: 'Contracts detail' },
            { slug: 'ico-contract', label: 'ICO deposit / start' },
            { slug: 'race-fee-wallets', label: 'Demo fee wallets' },
        ],
    },
    {
        title: 'Multisig V3',
        items: [
            { slug: 'multisig-hub', label: 'Multisig Control Center' },
            { slug: 'multisig-pause', label: 'Pause / Unpause' },
            { slug: 'multisig-withdraw-funds', label: 'Withdraw funds' },
            { slug: 'add-liquidity', label: 'Add liquidity' },
            { slug: 'multisig-set-price', label: 'Set swap price' },
            { slug: 'multisig-liquidity', label: 'Liquidity withdraw' },
            { slug: 'multisig-token-ops', label: 'Token settings' },
            { slug: 'multisig-swap-ops', label: 'Swap settings' },
            { slug: 'multisig-buy-distribution', label: 'BUY 55/45 wallets' },
            { slug: 'multisig-income-ops', label: 'Income / Poster' },
            { slug: 'v3-golive-multisig', label: 'V3 Go-Live wiring' },
            { slug: 'multisig-funds', label: 'Fund addresses (read-only)' },
        ],
    },
    {
        title: 'Members & money',
        items: [
            { slug: 'team', label: 'Team structure' },
            { slug: 'change-sponsor', label: 'Change team structure' },
            { slug: 'user-full-data', label: 'User janamkundli' },
            { slug: 'user-wallets', label: 'User wallets' },
            { slug: 'admin-deposit', label: 'Admin deposit' },
            { slug: 'member-withdrawals', label: 'Global withdrawals' },
            { slug: 'income-race-settle', label: 'Settle income as DNET' },
            { slug: 'income-minter-multisig', label: 'Income minter (Multisig)' },
            { slug: 'stake-fee-exempt-multisig', label: 'Stake 4% fee exempt (Multisig)' },
            { slug: 'support-tickets', label: 'Support & complaints' },
            { slug: 'withdrawals', label: 'Withdrawals' },
            { slug: 'treasury', label: 'Treasury address' },
            { slug: 'income', label: 'Income plan (read-only)' },
            { slug: 'income-jobs', label: 'Income release (manual)' },
            { slug: 'investments', label: 'Investments' },
            { slug: 'ledger-entries', label: 'Ledger' },
            { slug: 'milestone-payouts', label: 'Milestones' },
            { slug: 'race-coin-swaps', label: 'Demo coin swaps' },
            { slug: 'swap-transactions', label: 'Swap transactions' },
            { slug: 'member-popup', label: 'Member popup' },
        ],
    },
    {
        title: 'System',
        items: [
            { slug: 'users', label: 'Users' },
            { slug: 'roles', label: 'Roles' },
            { slug: 'lending-users', label: 'Lending users' },
        ],
    },
];

export function labelForAdminSlug(slug) {
    for (const group of adminMenu) {
        const hit = group.items.find((i) => i.slug === slug);
        if (hit) return hit.label;
    }
    return slug?.replace(/-/g, ' ') ?? 'Admin';
}