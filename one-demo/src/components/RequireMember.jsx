import { useAuth } from '@demo/demo/auth';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { DemoPageProvider } from '@demo/shim/inertia-react';

export default function RequireMember() {
    const { member } = useAuth();
    const location = useLocation();
    if (!member) return <Navigate to="/login" replace />;
    return (
        <DemoPageProvider routeName={location.pathname + location.search}>
            <Outlet />
        </DemoPageProvider>
    );
}