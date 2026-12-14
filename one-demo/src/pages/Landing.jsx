import { Link } from 'react-router-dom';

export default function Landing() {
    return (
        <div className="relative min-h-screen overflow-hidden bg-demo-bg bg-demo-hero">
            <div className="demo-grid-bg absolute inset-0 opacity-60" />
            <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 py-16 text-center">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-violet-200">
                    Client UAT · Frontend only
                </div>
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                    <span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-cyan-300 bg-clip-text text-transparent">
                        Demo Network
                    </span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-demo-muted sm:text-lg">
                    Explore the member experience and admin console with realistic sample data. No server, database, or wallet
                    connection required — built for safe client testing.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                    <Link to="/member" className="btn-primary min-w-[200px] px-8 py-3 text-base">
                        Open member panel
                    </Link>
                    <Link to="/admin" className="btn-ghost min-w-[200px] border-violet-400/30 px-8 py-3 text-base">
                        Open admin panel
                    </Link>
                </div>
                <ul className="mt-14 grid gap-3 text-left text-sm text-slate-400 sm:grid-cols-3">
                    <li className="glass-card px-4 py-3">English UI throughout</li>
                    <li className="glass-card px-4 py-3">Simulated actions &amp; toasts</li>
                    <li className="glass-card px-4 py-3">Refreshed violet / cyan theme</li>
                </ul>
            </div>
        </div>
    );
}