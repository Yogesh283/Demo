/** Reusable premium UI primitives — RACE Network v3 */

export function RxBadge({ tone = 'info', children, className = '' }) {
    const map = {
        success: 'rx-badge rx-badge--success',
        pending: 'rx-badge rx-badge--pending',
        info: 'rx-badge rx-badge--info',
    };
    return <span className={`${map[tone] ?? map.info} ${className}`}>{children}</span>;
}

export function RxGlassPanel({ className = '', children, as: Tag = 'section' }) {
    return <Tag className={`race-glass relative overflow-hidden rounded-[1.25rem] p-4 sm:p-5 ${className}`}>{children}</Tag>;
}

export function RxStatGradient({ label, value, hint, className = '', icon = null }) {
    return (
        <div className={`rx-stat-gradient px-4 py-4 sm:px-5 sm:py-5 ${className}`}>
            <div className="relative flex items-start justify-between gap-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300/90 sm:text-xs">{label}</p>
                {icon}
            </div>
            <p className="relative mt-2 font-mono text-xl font-bold text-white sm:text-2xl">{value}</p>
            {hint ? <p className="relative mt-1 text-xs text-slate-400">{hint}</p> : null}
        </div>
    );
}