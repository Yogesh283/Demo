import { createContext, useCallback, useContext, useState } from 'react';

const ToastCtx = createContext(() => {});

export function DemoToastProvider({ children }) {
    const [msg, setMsg] = useState(null);

    const toast = useCallback((text) => {
        setMsg(text);
        window.setTimeout(() => setMsg(null), 2800);
    }, []);

    return (
        <ToastCtx.Provider value={toast}>
            {children}
            {msg ? (
                <div className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-xl border border-cyan-400/40 bg-demo-card px-5 py-3 text-sm font-medium text-cyan-100 shadow-glow-cyan">
                    {msg}
                </div>
            ) : null}
        </ToastCtx.Provider>
    );
}

export function useDemoToast() {
    return useContext(ToastCtx);
}