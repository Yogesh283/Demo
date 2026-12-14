import DemoLogo from '@demo/components/DemoLogo';
import { Link } from '@demo/shim/inertia-react';

export default function BrandMark({ className = '' }) {
    return (
        <Link href="/" className={`inline-flex items-center gap-2 font-semibold tracking-tight hover:opacity-90 ${className}`}>
            <DemoLogo className="h-9 w-9" />
        </Link>
    );
}