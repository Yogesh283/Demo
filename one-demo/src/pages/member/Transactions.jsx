import DataTable from '@demo/components/DataTable';
import { recentTransactions } from '@demo/mock/data';
import { usd } from '@demo/lib/format';

export default function Transactions() {
    return (
        <div className="space-y-6 pb-20 lg:pb-0">
            <h2 className="font-display text-2xl font-bold">Transactions</h2>
            <DataTable
                keyField="id"
                columns={[
                    { key: 'id', label: 'Reference' },
                    { key: 'type', label: 'Type' },
                    {
                        key: 'amount',
                        label: 'Amount',
                        render: (r) => `${r.amount > 0 ? '+' : ''}${usd(r.amount)} ${r.asset}`,
                    },
                    { key: 'status', label: 'Status' },
                    { key: 'at', label: 'Date' },
                ]}
                rows={recentTransactions}
            />
        </div>
    );
}