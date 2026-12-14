export default function StatCard({ label, value, sub, accent = 'violet' }) {
    const ring =
        accent === 'cyan'
            ? 'from-cyan-500/20 to-transparent'
            : accent === 'mint'
              ? 'from-emerald-500/20 to-transparent'
              : 'from-violet-500/25 to-transparent';

    return (
        <div className={`glass-card relative overflow-hidden p-5`}>
            <div className={`pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${ring} blur-2xl`} />
            <p className="text-xs font-medium uppercase tracking-wider text-demo-muted">{label}</p>
            <p className="mt-2 font-display text-2xl font-bold text-white">{value}</p>
            {sub ? <p className="mt-1 text-xs text-demo-muted">{sub}</p> : null}
        </div>
    );
}