import { AuthGlowButton } from '@/Components/Auth/AuthPremiumShell';
import AuthPremiumShell from '@/Components/Auth/AuthPremiumShell';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import InputLabel from '@/Components/InputLabel';
import { useAuth } from '@demo/demo/auth';
import { Head, Link } from '@demo/shim/inertia-react';
import { useState } from 'react';

const DEMO_FILL = { email: 'demo@member.local', password: 'demo' };

export default function DemoLogin() {
    const { signInMember } = useAuth();
    const [email, setEmail] = useState(DEMO_FILL.email);
    const [password, setPassword] = useState(DEMO_FILL.password);

    return (
        <GuestLayout centerAuth mainClassName="w-full max-w-md">
            <Head title="Sign in" />
            <AuthPremiumShell
                title="Welcome back"
                subtitle="Use any email and password — this preview stores your session in the browser only."
                status="Instant access · wallet sign-in disabled in demo"
                footer={
                    <p className="text-center text-xs text-slate-400 sm:text-sm">
                        New here?{' '}
                        <Link href={route('register')} className="font-bold text-cyan-400 hover:text-cyan-300 hover:underline">
                            Create an account
                        </Link>
                    </p>
                }
            >
                <form
                    className="space-y-4"
                    onSubmit={(e) => {
                        e.preventDefault();
                        signInMember({ email, name: email.split('@')[0] || 'Member' });
                    }}
                >
                    <div>
                        <div className="mb-1.5 flex items-center justify-between gap-2">
                            <InputLabel value="Email" className="!mb-0" />
                            <button
                                type="button"
                                className="text-[11px] font-semibold text-violet-300 hover:text-violet-200"
                                onClick={() => {
                                    setEmail(DEMO_FILL.email);
                                    setPassword(DEMO_FILL.password);
                                }}
                            >
                                Fill demo credentials
                            </button>
                        </div>
                        <TextInput
                            variant="dark"
                            className="mt-1 block w-full"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                        />
                    </div>
                    <div>
                        <InputLabel value="Password" />
                        <TextInput
                            type="password"
                            variant="dark"
                            className="mt-1 block w-full"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Any value works"
                        />
                    </div>
                    <AuthGlowButton>Sign in to member panel</AuthGlowButton>
                    <p className="text-center text-[11px] leading-relaxed text-slate-500">
                        By continuing you acknowledge this is a UI preview with simulated balances and transactions.
                    </p>
                </form>
            </AuthPremiumShell>
        </GuestLayout>
    );
}