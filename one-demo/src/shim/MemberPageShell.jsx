/** Demo: lightweight shell — no absolute backdrop layers (avoids mobile layout gap). */
export default function MemberPageShell({ children, className = '', aligned = true }) {
    return (
        <div className={`relative min-w-0 overflow-x-clip ${aligned ? 'space-y-5 sm:space-y-6' : ''} ${className}`}>
            {children}
        </div>
    );
}