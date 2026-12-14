import { leadershipTiers } from '@demo/mock/data';

export default function Leadership() {
    return (
        <div className="space-y-6 pb-20 lg:pb-0">
            <h2 className="font-display text-2xl font-bold">Community leadership</h2>
            <div className="grid gap-4 md:grid-cols-2">
                {leadershipTiers.map((t) => (
                    <div
                        key={t.tier}
                        className={`glass-card p-5 ${t.you ? 'ring-2 ring-violet-500/50' : 'opacity-75'}`}
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="font-display text-lg font-bold">{t.tier}</h3>
                            {t.you ? (
                                <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-xs font-semibold text-violet-200">
                                    Current
                                </span>
                            ) : null}
                        </div>
                        <p className="mt-2 text-sm text-demo-muted">{t.requirement}</p>
                        <p className="mt-3 text-sm">
                            Royalty bonus: <span className="font-bold text-cyan-300">{t.bonus}</span>
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}