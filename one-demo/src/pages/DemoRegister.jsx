import { AuthGlowButton } from '@/Components/Auth/AuthPremiumShell';
import AuthPremiumShell from '@/Components/Auth/AuthPremiumShell';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import GuestLayout from '@/Layouts/GuestLayout';
import { useAuth } from '@demo/demo/auth';
import { Head, Link } from '@demo/shim/inertia-react';
import { useState } from 'react';

export default function DemoRegister() {
    const { signInMember } = useAuth();
    const [joinCode, setJoinCode] = useState('DN784291');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    return (
        <GuestLayout centerAuth mainClassName="w-full max-w-md">
            <Head title="Create account" />
            <AuthPremiumShell
                title="Join the preview"
                subtitle="Sponsor code is optional. One tap creates a local member session — same menus as production."
                status="No KYC · no chain · emblem plan demo data included"
                footer={
                    <p className="text-center text-xs text-slate-400 sm:text-sm">
                        Already have access?{' '}
                        <Link href={route('login')} className="font-bold text-cyan-400 hover:text-cyan-300 hover:underline">
                            Sign in
                        </Link>
                    </p>
                }
            >
                <form
                    className="space-y-4"
                    onSubmit={(e) => {
                        e.preventDefault();
                        const display = name.trim() || 'New Member';
                        signInMember({ email: email.trim() || 'new@demo.network', name: display });
                    }}
                >
                    <div>
                        <InputLabel value="Sponsor join code (optional)" />
                        <TextInput
                            variant="dark"
                            className="mt-1 block w-full font-mono uppercase tracking-wider"
                            value={joinCode}
                            maxLength={8}
                            onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                            placeholder="DN784291"
                        />
                        <p className="mt-1.5 text-[11px] text-slate-500">Demo code prefilled — change or clear freely.</p>
                    </div>
                    <div>
                        <InputLabel value="Display name" />
                        <TextInput
                            variant="dark"
                            className="mt-1 block w-full"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Alex Member"
                        />
                    </div>
                    <div>
                        <InputLabel value="Email (optional)" />
                        <TextInput
                            variant="dark"
                            className="mt-1 block w-full"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                        />
                    </div>
                    <AuthGlowButton>Create account &amp; open dashboard</AuthGlowButton>
                </form>
            </AuthPremiumShell>
        </GuestLayout>
    );
}