import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const accents = {
    sky: 'border-cyan-400/25 hover:border-cyan-400/50 hover:shadow-[0_0_32px_rgba(34,211,238,0.15)]',
    violet: 'border-violet-400/25 hover:border-violet-400/45',
    emerald: 'border-emerald-400/30 hover:border-emerald-400/55',
    amber: 'border-amber-400/25 hover:border-amber-400/45',
    rose: 'border-rose-400/20 hover:border-rose-400/40',
    slate: 'border-cyan-400/20 hover:border-cyan-400/40',
};

export default function GlassHoverCard({ to, title, subtitle, meta, accent = 'slate', children }) {
    const border = accents[accent] ?? accents.slate;
    const inner = (
        <motion.div
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
            className={`race-glass group relative cursor-pointer overflow-hidden rounded-2xl border p-5 backdrop-blur-md ${border}`}
        >
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-400/15 blur-2xl opacity-60 group-hover:opacity-100" />
            <p className="relative text-[0.65rem] font-bold uppercase tracking-[0.18em] text-cyan-300/90">{subtitle}</p>
            <h3 className="relative mt-1 font-poppins text-lg font-bold text-white">{title}</h3>
            {meta ? <p className="relative mt-2 font-mono text-sm font-semibold text-emerald-300">{meta}</p> : null}
            {children}
            <p className="relative mt-4 text-xs font-semibold text-cyan-400/80 opacity-0 transition-opacity group-hover:opacity-100">
                Open →
            </p>
        </motion.div>
    );
    if (to) return <Link to={to} className="block outline-none">{inner}</Link>;
    return inner;
}