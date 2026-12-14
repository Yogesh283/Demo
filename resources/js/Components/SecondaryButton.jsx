export default function SecondaryButton({
    type = 'button',
    className = '',
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            type={type}
            className={
                'inline-flex min-h-[2.75rem] items-center justify-center gap-2 rounded-xl border border-violet-400/30 bg-[#0F172A]/65 px-4 py-2 text-sm font-semibold text-slate-100 shadow-[0_0_20px_rgba(139,92,246,0.08)] backdrop-blur-sm transition duration-150 ease-in-out hover:border-cyan-400/50 hover:bg-[#1E293B]/90 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120] disabled:cursor-not-allowed disabled:opacity-60 ' +
                className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
