import { useAuth } from '@demo/demo/auth';
import { Navigate, Outlet } from 'react-router-dom';

export default function RequireAdmin() {
    const { admin } = useAuth();
    if (!admin) return <Navigate to="/admin/login" replace />;
    return <Outlet />;
}