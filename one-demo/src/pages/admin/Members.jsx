import DataTable from '@demo/components/DataTable';
import { useDemoToast } from '@demo/components/DemoToast';
import { adminMembers } from '@demo/mock/data';
import { usd } from '@demo/lib/format';

export default function AdminMembers() {
    const toast = useDemoToast();
    return (
        <div className="space-y-6">
            <h1 className="font-display text-2xl font-bold text-white">Members</h1>
            <DataTable
                keyField="id"
                columns={[
                    { key: 'id', label: '#' },
                    { key: 'name', label: 'Name' },
                    { key: 'code', label: 'Member ID' },
                    { key: 'balance', label: 'Balance', render: (r) => usd(r.balance) },
                    { key: 'team', label: 'Team size' },
                    { key: 'status', label: 'Status' },
                    {
                        key: 'actions',
                        label: '',
                        render: (r) => (
                            <button
                                type="button"
                                className="text-xs font-semibold text-blue-400 hover:underline"
                                onClick={() => toast(`View ${r.code} (demo).`)}
                            >
                                View
                            </button>
                        ),
                    },
                ]}
                rows={adminMembers}
            />
        </div>
    );
}