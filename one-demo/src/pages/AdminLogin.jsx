import { DEMO_PROJECT_NAME } from '@demo/brand/demoBrand';
import DemoLogo from '@demo/components/DemoLogo';
import { useAuth } from '@demo/demo/auth';
import { Head } from '@demo/shim/inertia-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function AdminLogin() {
    const { signInAdmin } = useAuth();
    const [user, setUser] = useState('admin');
    const [pass, setPass] = useState('demo');

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#020617] px-4">
            <Head title="Admin sign in" />
            <div className="demo-landing__mesh absolute inset-0 opacity-80" aria-hidden />
            <motion.form
                onSubmit={(e) => {
                    e.preventDefault();
                    signInAdmin();
                }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-[#0f172a]/90 p-8 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.8)] backdrop-blur-xl"
            >
                <div className="mb-8 text-center">
                    <div className="flex justify-center">
                        <DemoLogo className="h-14 w-14" />
                    </div>
                    <h1 className="mt-4 font-poppins text-2xl font-bold text-white">{DEMO_PROJECT_NAME}</h1>
                    <p className="mt-1 text-sm text-slate-400">Administration · any login works</p>
                </div>
                <label className="mb-2 block text-sm font-medium text-slate-300">Username</label>
                <input
                    className="mb-4 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-white outline-none ring-sky-500/40 focus:ring-2"
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
                />
                <label className="mb-2 block text-sm font-medium text-slate-300">Password</label>
                <input
                    type="password"
                    className="mb-6 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-white outline-none ring-sky-500/40 focus:ring-2"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                />
                <button
                    type="submit"
                    className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 py-3 font-bold text-white shadow-[0_12px_40px_-12px_rgba(37,99,235,0.65)]"
                >
                    Sign in to admin
                </button>
                <Link to="/" className="mt-5 block text-center text-sm text-slate-500 hover:text-sky-300">
                    ← Back to website
                </Link>
            </motion.form>
        </div>
    );
}