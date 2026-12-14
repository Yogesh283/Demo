import DataTable from '@demo/components/DataTable';
import { useDemoToast } from '@demo/components/DemoToast';
import { adminWithdrawals } from '@demo/mock/data';
import { usd } from '@demo/lib/format';

export default function AdminWithdrawals() {
    const toast = useDemoToast();
    return (
        <div className="space-y-6">
            <h1 className="font-display text-2xl font-bold text-white">Withdrawals</h1>
            <DataTable
                keyField="id"
                columns={[
                    { key: 'id', label: 'Request' },
                    { key: 'member', label: 'Member' },
                    { key: 'gross', label: 'Gross', render: (r) => usd(r.gross) },
                    { key: 'net', label: 'Net', render: (r) => usd(r.net) },
                    { key: 'status', label: 'Status' },
                    { key: 'at', label: 'Submitted' },
                    {
                        key: 'act',
                        label: '',
                        render: (r) =>
                            r.status === 'Pending' ? (
                                <button
                                    type="button"
                                    className="text-xs font-semibold text-emerald-400"
                                    onClick={() => toast(`Approved ${r.id} (demo).`)}
                                >
                                    Approve
                                </button>
                            ) : (
                                '—'
                            ),
                    },
                ]}
                rows={adminWithdrawals}
            />
        </div>
    );
}