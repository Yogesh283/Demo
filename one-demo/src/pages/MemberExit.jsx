import { useAuth } from '@demo/demo/auth';
import { useEffect } from 'react';

/** Leave member demo and return to the public landing page. */
export default function MemberExit() {
    const { exitToLanding } = useAuth();
    useEffect(() => {
        exitToLanding();
    }, [exitToLanding]);
    return null;
}