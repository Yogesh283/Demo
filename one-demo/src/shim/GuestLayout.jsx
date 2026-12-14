export default function DemoGuestLayout({ children, centerAuth = true, mainClassName = 'w-full max-w-md', contentClassName = '' }) {
    return (
        <div className="demo-auth-screen demo-landing--plum relative min-h-[100dvh] overflow-hidden font-inter text-slate-100 antialiased">
            <div className="demo-landing__mesh pointer-events-none absolute inset-0" aria-hidden />
            <div className="demo-landing__orb demo-landing__orb--a pointer-events-none opacity-40" aria-hidden />
            <div className="demo-landing__orb demo-landing__orb--b pointer-events-none opacity-35" aria-hidden />

            <div
                className={`relative z-10 flex min-h-[100dvh] justify-center overflow-y-auto px-4 py-8 sm:px-6 sm:py-12 ${
                    centerAuth ? 'items-center' : 'items-start sm:items-center'
                } ${contentClassName}`}
            >
                <main className={`${mainClassName} w-full`}>{children}</main>
            </div>
        </div>
    );
}