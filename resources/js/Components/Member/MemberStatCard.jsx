import MemberIcon from '@/Components/Member/MemberIcon';

export default function MemberStatCard({ label, value, hint, className = '', valueClassName = '', icon = null }) {
    return (
        <div className={`rx-stat-gradient min-w-0 ${className}`}>
            <div className="relative flex items-start justify-between gap-2">
                <p className="min-w-0 text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-300/85 sm:text-xs">{label}</p>
                {icon ? (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                        <MemberIcon name={icon} className="h-4 w-4" />
                    </span>
                ) : null}
            </div>
            <p className={`relative mt-2 break-words text-xl font-bold text-white sm:text-2xl ${valueClassName}`}>{value}</p>
            {hint ? <p className="relative mt-1 text-xs text-slate-400">{hint}</p> : null}
        </div>
    );
}