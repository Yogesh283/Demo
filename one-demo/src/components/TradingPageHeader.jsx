export default function TradingPageHeader({ title, subtitle }) {
    return (
        <header className="trading-page-hero mb-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400/90">Invest · ROI · Trade</p>
            <h1>{title}</h1>
            {subtitle ? <p className="mt-1 text-sm text-slate-400">{subtitle}</p> : null}
        </header>
    );
}