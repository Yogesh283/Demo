import { DEMO_PROJECT_NAME, DEMO_TAGLINE } from '@demo/brand/demoBrand';
import DemoLogo from '@demo/components/DemoLogo';
import { Link } from '@demo/shim/inertia-react';
import { motion } from 'framer-motion';

function AuthGlowButton({ children, disabled, type = 'submit', onClick }) {
    return (
        <motion.button
            type={type}
            disabled={disabled}
            onClick={onClick}
            whileHover={disabled ? undefined : { y: -2 }}
            whileTap={disabled ? undefined : { scale: 0.99 }}
            className="relative w-full overflow-hidden rounded-xl border border-cyan-400/35 bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500 py-3 text-sm font-extrabold text-white shadow-[0_12px_40px_-8px_rgba(99,102,241,0.55),0_0_28px_rgba(34,211,238,0.2)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 sm:rounded-2xl sm:py-3.5 sm:text-base"
        >
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/15 to-transparent" />
            <span className="relative">{children}</span>
        </motion.button>
    );
}

export { AuthGlowButton };

export default function AuthPremiumShell({ title, subtitle, status, children, footer = null, maxWidth = 'max-w-md' }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className={`relative z-[2] mx-auto w-full ${maxWidth}`}
        >
            <div className="demo-auth-card race-glass relative overflow-hidden rounded-[1.35rem] border border-cyan-400/25 p-5 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.65),0_0_48px_rgba(34,211,238,0.08)] backdrop-blur-2xl sm:rounded-[1.75rem] sm:p-8">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-12 h-52 w-52 rounded-full bg-cyan-400/15 blur-3xl" />
                <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

                <motion.div className="relative text-center" initial={{ scale: 0.96 }} animate={{ scale: 1 }} transition={{ delay: 0.05 }}>
                    <Link href="/" className="inline-flex flex-col items-center gap-3 outline-none">
                        <DemoLogo className="h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]" />
                        <span className="font-poppins text-lg font-bold tracking-tight text-white sm:text-xl">{DEMO_PROJECT_NAME}</span>
                    </Link>
                    <p className="mx-auto mt-2 max-w-xs text-[11px] leading-relaxed text-slate-400 sm:text-xs">{DEMO_TAGLINE}</p>
                    <span className="demo-auth-badge mt-4 inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-violet-200">
                        Client preview · no server
                    </span>
                </motion.div>

                <div className="relative mt-8 border-t border-white/10 pt-6 text-center sm:mt-10 sm:pt-8">
                    {title ? (
                        <h1 className="font-poppins text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h1>
                    ) : null}
                    {subtitle ? <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-400">{subtitle}</p> : null}
                </div>

                {status ? (
                    <div className="relative mt-4 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2.5 text-center text-xs font-medium text-emerald-100 sm:text-sm">
                        {status}
                    </div>
                ) : null}

                <div className="relative mt-6 sm:mt-8">{children}</div>
                {footer ? <div className="relative mt-6 border-t border-white/10 pt-5 sm:mt-8">{footer}</div> : null}
            </div>
        </motion.div>
    );
}