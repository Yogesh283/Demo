import StatCard from '@demo/components/StatCard';
import { useDemoToast } from '@demo/components/DemoToast';
import { memberStats } from '@demo/mock/data';
import { race, usd } from '@demo/lib/format';

export default function Wallet() {
    const toast = useDemoToast();
    return (
        <div className="space-y-6 pb-20 lg:pb-0">
            <h2 className="font-display text-2xl font-bold">Wallet</h2>
            <div className="grid gap-4 sm:grid-cols-2">
                <StatCard label="USDT virtual balance" value={usd(memberStats.balanceUsd)} />
                <StatCard label="On-chain DNET (demo)" value={race(memberStats.raceBalance, 2)} accent="cyan" />
            </div>
            <button type="button" className="btn-primary" onClick={() => toast('Deposit address copied (demo).')}>
                Copy deposit address
            </button>
        </div>
    );
}