import DataTable from '@demo/components/DataTable';
import { useDemoToast } from '@demo/components/DemoToast';
import { stakes } from '@demo/mock/data';
import { usd } from '@demo/lib/format';

export default function Staking() {
    const toast = useDemoToast();
    return (
        <div className="space-y-6 pb-20 lg:pb-0">
            <h2 className="font-display text-2xl font-bold">Staking</h2>
            <DataTable
                keyField="id"
                columns={[
                    { key: 'id', label: 'Stake' },
                    { key: 'package', label: 'Package' },
                    { key: 'principal', label: 'Principal', render: (r) => usd(r.principal) },
                    { key: 'apy', label: 'APY', render: (r) => `${r.apy}%` },
                    { key: 'earned', label: 'Earned', render: (r) => usd(r.earned) },
                    { key: 'daysLeft', label: 'Days left' },
                    {
                        key: 'actions',
                        label: '',
                        render: (r) => (
                            <button
                                type="button"
                                className="text-xs font-semibold text-cyan-400 hover:underline"
                                onClick={() => toast(`Demo claim for ${r.id} — credited to income wallet.`)}
                            >
                                Claim reward
                            </button>
                        ),
                    },
                ]}
                rows={stakes}
            />
            <button type="button" className="btn-primary" onClick={() => toast('New stake flow — demo only.')}>
                Add new stake
            </button>
        </div>
    );
}