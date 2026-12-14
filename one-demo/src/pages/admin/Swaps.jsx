import DataTable from '@demo/components/DataTable';
import { adminSwaps } from '@demo/mock/data';
import { usd } from '@demo/lib/format';

export default function AdminSwaps() {
    return (
        <div className="space-y-6">
            <h1 className="font-display text-2xl font-bold text-white">Swap activity</h1>
            <DataTable
                keyField="id"
                columns={[
                    { key: 'id', label: 'Trade' },
                    { key: 'side', label: 'Side' },
                    { key: 'race', label: 'DNET' },
                    { key: 'usdt', label: 'USDT', render: (r) => usd(r.usdt) },
                    { key: 'wallet', label: 'Wallet' },
                    { key: 'at', label: 'Time' },
                ]}
                rows={adminSwaps}
            />
        </div>
    );
}