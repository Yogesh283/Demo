import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MEMBER_KEY = 'one_demo_member';
const ADMIN_KEY = 'one_demo_admin';

const AuthContext = createContext(null);

function readMember() {
    try {
        const raw = localStorage.getItem(MEMBER_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function AuthProvider({ children }) {
    const [member, setMember] = useState(() => (typeof window !== 'undefined' ? readMember() : null));
    const [admin, setAdmin] = useState(() =>
        typeof window !== 'undefined' ? localStorage.getItem(ADMIN_KEY) === '1' : false,
    );
    const navigate = useNavigate();

    const signInMember = useCallback(
        (payload = {}) => {
            const user = {
                id: 1001,
                name: payload.name?.trim() || 'Alex Morgan',
                email: payload.email?.trim() || 'demo@member.local',
                member_code: 'OD784291',
                referral_code: 'OD784291',
                wallet_address: '0x742d35Cc6634C0532925a3b844Bc9e7595f9f3a',
                ...payload,
            };
            localStorage.setItem(MEMBER_KEY, JSON.stringify(user));
            setMember(user);
            navigate('/dashboard');
        },
        [navigate],
    );

    const signOutMember = useCallback(() => {
        localStorage.removeItem(MEMBER_KEY);
        setMember(null);
        navigate('/login');
    }, [navigate]);

    const exitToLanding = useCallback(() => {
        localStorage.removeItem(MEMBER_KEY);
        setMember(null);
        navigate('/');
    }, [navigate]);

    const signInAdmin = useCallback(() => {
        localStorage.setItem(ADMIN_KEY, '1');
        setAdmin(true);
        navigate('/admin');
    }, [navigate]);

    const signOutAdmin = useCallback(() => {
        localStorage.removeItem(ADMIN_KEY);
        setAdmin(false);
        navigate('/admin/login');
    }, [navigate]);

    const value = useMemo(
        () => ({ member, admin, signInMember, signOutMember, exitToLanding, signInAdmin, signOutAdmin }),
        [member, admin, signInMember, signOutMember, exitToLanding, signInAdmin, signOutAdmin],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth outside provider');
    return ctx;
}