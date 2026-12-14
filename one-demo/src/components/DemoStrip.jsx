import { Link } from 'react-router-dom';
import { DEMO_PROJECT_NAME } from '@demo/brand/demoBrand';

export default function DemoStrip() {
    return (
        <div className="relative z-[200] border-b border-sky-500/25 bg-[#0B1120]/95 px-3 py-2 text-center text-[11px] text-slate-300 backdrop-blur-md sm:text-xs">
            <span className="font-semibold text-sky-300">{DEMO_PROJECT_NAME}</span> preview — simulated data only.{' '}
            <Link to="/admin/login" className="font-semibold text-white underline decoration-sky-500/50 underline-offset-2">
                Admin
            </Link>
        </div>
    );
}