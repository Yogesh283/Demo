import { DEMO_LOGO_SRC, DEMO_LOGO_ALT, DEMO_PROJECT_NAME } from '@demo/brand/demoBrand';

export default function DemoLogo({ className = 'h-9 w-9', nameClassName = '', showName = false, name = DEMO_PROJECT_NAME }) {
    return (
        <span className={`inline-flex items-center gap-2.5 ${showName ? '' : ''}`}>
            <img src={DEMO_LOGO_SRC} alt={DEMO_LOGO_ALT} className={`shrink-0 object-contain ${className}`} />
            {showName ? <span className={`font-poppins text-sm font-bold tracking-tight ${nameClassName}`}>{name}</span> : null}
        </span>
    );
}