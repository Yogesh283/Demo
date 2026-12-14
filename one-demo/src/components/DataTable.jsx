export default function DataTable({ columns, rows, keyField = 'id' }) {
    return (
        <div className="overflow-x-auto rounded-2xl border border-white/[0.06]">
            <table className="min-w-full text-left text-sm">
                <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-demo-muted">
                    <tr>
                        {columns.map((col) => (
                            <th key={col.key} className="whitespace-nowrap px-4 py-3 font-semibold">
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                    {rows.map((row) => (
                        <tr key={row[keyField]} className="hover:bg-white/[0.03]">
                            {columns.map((col) => (
                                <td key={col.key} className="whitespace-nowrap px-4 py-3 text-white/90">
                                    {col.render ? col.render(row) : row[col.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}