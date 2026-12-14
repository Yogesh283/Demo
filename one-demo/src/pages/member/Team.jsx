import DataTable from '@demo/components/DataTable';
import StatCard from '@demo/components/StatCard';
import { memberStats, teamRows } from '@demo/mock/data';
import { usd } from '@demo/lib/format';

export default function Team() {
    return (
        <div className="space-y-6 pb-20 lg:pb-0">
            <h2 className="font-display text-2xl font-bold">Team</h2>
            <div className="grid gap-4 sm:grid-cols-2">
                <StatCard label="Direct team" value={memberStats.directRefs} />
                <StatCard label="Total downline" value={memberStats.teamSize} accent="mint" />
            </div>
            <DataTable
                keyField="code"
                columns={[
                    { key: 'name', label: 'Member' },
                    { key: 'code', label: 'ID' },
                    { key: 'level', label: 'Level' },
                    { key: 'volume', label: 'Volume', render: (r) => usd(r.volume) },
                    { key: 'status', label: 'Status' },
                ]}
                rows={teamRows}
            />
        </div>
    );
}