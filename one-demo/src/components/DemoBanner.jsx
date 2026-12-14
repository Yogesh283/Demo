import { DEMO_PROJECT_NAME } from '@demo/brand/demoBrand';

export default function DemoBanner() {
    return (
        <div className="border-b border-sky-500/20 bg-slate-900/80 px-4 py-2 text-center text-[11px] text-slate-400 sm:text-xs">
            <span className="font-semibold text-sky-300">{DEMO_PROJECT_NAME}</span> admin · sample data · actions are simulated
        </div>
    );
}