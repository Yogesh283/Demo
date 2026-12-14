import { motion } from 'framer-motion';

function IconOrb({ children, gradient, glow, className = '' }) {
    return (
        <div className={`relative flex h-14 w-14 shrink-0 items-center justify-center sm:h-16 sm:w-16 ${className}`}>
            <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${gradient} shadow-lg ${glow} opacity-90`}
                style={{ transform: 'perspective(400px) rotateX(12deg) rotateY(-8deg)' }}
            />
            <div className="absolute inset-[3px] rounded-[0.85rem] bg-[#060b14]/40 backdrop-blur-sm" />
            <span className="relative text-white drop-shadow-md">{children}</span>
        </div>
    );
}

const svgProps = { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', strokeWidth: 1.6, className: 'h-7 w-7 sm:h-8 sm:w-8' };

export function Icon3DWallet() {
    return (
        <IconOrb gradient="from-cyan-400 to-blue-600" glow="shadow-cyan-500/40">
            <svg {...svgProps}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3" />
            </svg>
        </IconOrb>
    );
}

export function Icon3DCoins() {
    return (
        <IconOrb gradient="from-emerald-400 to-teal-600" glow="shadow-emerald-500/35">
            <svg {...svgProps}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        </IconOrb>
    );
}

export function Icon3DChart() {
    return (
        <IconOrb gradient="from-violet-500 to-indigo-600" glow="shadow-violet-500/40">
            <svg {...svgProps}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
        </IconOrb>
    );
}

export function Icon3DTrophy() {
    return (
        <IconOrb gradient="from-amber-400 to-orange-600" glow="shadow-amber-500/35">
            <svg {...svgProps}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.504-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m3.375 0h.872m0 0a2.25 2.25 0 012.25-2.25v0a2.25 2.25 0 00-2.25-2.25h-2.25a2.25 2.25 0 00-2.25 2.25v0a2.25 2.25 0 012.25 2.25" />
            </svg>
        </IconOrb>
    );
}

export function Icon3DTeam() {
    return (
        <IconOrb gradient="from-fuchsia-500 to-purple-600" glow="shadow-fuchsia-500/35">
            <svg {...svgProps}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.09 9.09 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666M18 18.72a9.09 9.09 0 005.06-2.687m0 0a9.01 9.01 0 00-.94-3.197m0 0A9 9 0 005.64 5.64m9.367 9.367a9 9 0 00-9.367 9.367m9.367-9.367c.11-.408.17-.84.17-1.284m0 0a3 3 0 01-6 0m6 0a3 3 0 00-6 0" />
            </svg>
        </IconOrb>
    );
}

export function Icon3DRocket() {
    return (
        <IconOrb gradient="from-sky-400 to-cyan-600" glow="shadow-sky-500/35" className="!h-12 !w-12">
            <svg {...svgProps} className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.58a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
            </svg>
        </IconOrb>
    );
}

export function Icon3DTarget() {
    return (
        <IconOrb gradient="from-blue-500 to-indigo-700" glow="shadow-blue-500/35" className="!h-12 !w-12">
            <svg {...svgProps} className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zm-7.518-.267A8.25 8.25 0 1120.25 10.5M8.288 14.212A5.25 5.25 0 1117.25 10.5" />
            </svg>
        </IconOrb>
    );
}

export function Icon3DStake() {
    return (
        <IconOrb gradient="from-indigo-500 to-violet-700" glow="shadow-indigo-500/35">
            <svg {...svgProps}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
            </svg>
        </IconOrb>
    );
}

export function Icon3DProfit() {
    return (
        <IconOrb gradient="from-lime-400 to-emerald-600" glow="shadow-lime-500/35">
            <svg {...svgProps}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
            </svg>
        </IconOrb>
    );
}

export function Icon3DGift() {
    return (
        <IconOrb gradient="from-pink-500 to-rose-600" glow="shadow-rose-500/35" className="!h-12 !w-12">
            <svg {...svgProps} className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
            </svg>
        </IconOrb>
    );
}

export function DashboardSparkline({ values, stroke = '#22d3ee', className = '' }) {
    const pts = (values ?? []).map((v) => Number(v) || 0);
    if (pts.length < 2) {
        return <div className={`h-10 ${className}`} aria-hidden />;
    }
    const max = Math.max(...pts, 0.0001);
    const w = 120;
    const h = 40;
    const coords = pts.map((v, i) => {
        const x = (i / (pts.length - 1)) * w;
        const y = h - (v / max) * (h - 4) - 2;
        return `${x},${y}`;
    });
    const area = `M0,${h} L${coords.join(' L')} L${w},${h} Z`;
    return (
        <svg viewBox={`0 0 ${w} ${h}`} className={`h-10 w-full max-w-[140px] ${className}`} aria-hidden>
            <defs>
                <linearGradient id={`sp-${stroke.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={stroke} stopOpacity="0.45" />
                    <stop offset="100%" stopColor={stroke} stopOpacity="0" />
                </linearGradient>
            </defs>
            <path d={area} fill={`url(#sp-${stroke.replace('#', '')})`} />
            <polyline fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" points={coords.join(' ')} />
        </svg>
    );
}

export function PremiumStatCard({ title, value, sub, trend, sparkValues, accent, borderGlow, icon, delay = 0 }) {
    const trendNum = trend ? parseFloat(String(trend).replace(/[^0-9.-]/g, '')) : null;
    const trendUp = trendNum != null && !Number.isNaN(trendNum) && trendNum >= 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.35 }}
            whileHover={{ y: -6 }}
            className={`rx-stat-gradient group relative overflow-hidden rounded-2xl border bg-[#0a1020]/70 p-4 backdrop-blur-xl sm:p-5 ${borderGlow}`}
        >
            <div className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${accent} opacity-20 blur-2xl transition group-hover:opacity-35`} />
            <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-slate-400">{title}</p>
                    <p className="mt-2 font-mono text-xl font-extrabold tracking-tight text-white sm:text-2xl">{value}</p>
                    {sub ? <p className="mt-1 text-xs text-slate-400">{sub}</p> : null}
                    {trend ? (
                        <p className={`mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${trendUp ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'}`}>
                            <span>{trend}</span>
                            <span className="opacity-70">vs prior bucket</span>
                        </p>
                    ) : null}
                </div>
                {icon}
            </div>
            <motion.div className="relative mt-3" initial={{ opacity: 0.6 }} whileHover={{ opacity: 1 }}>
                <DashboardSparkline values={sparkValues} stroke={accent.includes('cyan') ? '#22d3ee' : accent.includes('violet') ? '#a78bfa' : accent.includes('emerald') ? '#34d399' : '#38bdf8'} />
            </motion.div>
        </motion.div>
    );
}