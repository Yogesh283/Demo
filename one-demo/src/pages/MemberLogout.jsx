import { useAuth } from '@demo/demo/auth';
import { useEffect } from 'react';

export default function MemberLogout() {
    const { signOutMember } = useAuth();
    useEffect(() => {
        signOutMember();
    }, [signOutMember]);
    return null;
}