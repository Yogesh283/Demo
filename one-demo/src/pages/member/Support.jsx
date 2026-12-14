import { useDemoToast } from '@demo/components/DemoToast';
import { useState } from 'react';

export default function Support() {
    const toast = useDemoToast();
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');

    return (
        <div className="mx-auto max-w-xl space-y-6 pb-20 lg:pb-0">
            <h2 className="font-display text-2xl font-bold">Support</h2>
            <form
                className="glass-card space-y-4 p-6"
                onSubmit={(e) => {
                    e.preventDefault();
                    toast('Ticket sent (demo — not stored).');
                    setSubject('');
                    setMessage('');
                }}
            >
                <input
                    placeholder="Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5"
                    required
                />
                <textarea
                    placeholder="How can we help?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5"
                    required
                />
                <button type="submit" className="btn-primary w-full">
                    Send message
                </button>
            </form>
        </div>
    );
}