const svg = { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', strokeWidth: 1.6, className: 'h-7 w-7' };

function Orb({ gradient, glow, children, sm }) {
    const sz = sm ? 'h-11 w-11' : 'h-14 w-14';
    return (
        <div className={`relative flex ${sz} shrink-0 items-center justify-center`}>
            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${gradient} shadow-lg ${glow}`} style={{ transform: 'perspective(360px) rotateX(14deg) rotateY(-10deg)' }} />
            <div className="absolute inset-[2px] rounded-[0.7rem] bg-[#060b14]/50" />
            <span className="relative text-white">{children}</span>
        </div>
    );
}

export function I3Wallet() {
    return (
        <Orb gradient="from-cyan-400 to-blue-600" glow="shadow-cyan-500/30">
            <svg {...svg}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6" /></svg>
        </Orb>
    );
}
export function I3Chart() {
    return (
        <Orb gradient="from-violet-500 to-indigo-600" glow="shadow-violet-500/35">
            <svg {...svg}><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>
        </Orb>
    );
}
export function I3Trophy() {
    return (
        <Orb gradient="from-emerald-400 to-teal-600" glow="shadow-emerald-500/30">
            <svg {...svg}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.504-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m3.375 0h.872" /></svg>
        </Orb>
    );
}
export function I3Coins() {
    return (
        <Orb gradient="from-amber-400 to-orange-600" glow="shadow-amber-500/30">
            <svg {...svg}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </Orb>
    );
}
export function I3Stake({ sm }) {
    return (
        <Orb sm={sm} gradient="from-sky-400 to-cyan-600" glow="shadow-cyan-500/25">
            <svg {...svg} className={sm ? 'h-5 w-5' : 'h-7 w-7'}><path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672z" /></svg>
        </Orb>
    );
}
export function I3Team({ sm }) {
    return (
        <Orb sm={sm} gradient="from-fuchsia-500 to-purple-600" glow="shadow-fuchsia-500/25">
            <svg {...svg} className={sm ? 'h-5 w-5' : 'h-7 w-7'}><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.09 9.09 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666M18 18.72a9.09 9.09 0 005.06-2.687m0 0A9 9 0 005.64 5.64" /></svg>
        </Orb>
    );
}
export function I3Gift({ sm }) {
    return (
        <Orb sm={sm} gradient="from-pink-500 to-rose-600" glow="shadow-rose-500/25">
            <svg {...svg} className={sm ? 'h-5 w-5' : 'h-7 w-7'}><path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21" /></svg>
        </Orb>
    );
}