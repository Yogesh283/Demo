const baseBlockchain = {
    chain_id: 56,
    is_testnet: false,
    rpc_url: 'https://bsc-dataseed.binance.org',
    blockchain_only: false,
    contracts: { usdt: '0x0000000000000000000000000000000000000001' },
    web3: { usdt_contract: '0x0000000000000000000000000000000000000001' },
    ico: { on_chain_enabled: false, ico_ready: false },
};

export function getPageProps(routeName) {
    const member = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('one_demo_member') || 'null') : null;

    return {
        errors: {},
        flash: {},
        auth: { user: member },
        adminViewOnly: false,
        memberPopup: { enabled: false },
        incomeHub: { total_income_usd: '12840.55' },
        blockchain: baseBlockchain,
        memberActivation: { active: true, label: 'ID Active' },
        title: routeName,
    };
}
