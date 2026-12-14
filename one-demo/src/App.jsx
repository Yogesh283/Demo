import { DemoToastProvider } from '@demo/components/DemoToast';
import RequireAdmin from '@demo/components/RequireAdmin';
import RequireMember from '@demo/components/RequireMember';
import { AuthProvider } from '@demo/demo/auth';
import OrchidAdminLayout, { AdminDashboardHome, AdminSectionScreen } from '@demo/layouts/OrchidAdminLayout';
import AdminLogin from '@demo/pages/AdminLogin';
import DemoLogin from '@demo/pages/DemoLogin';
import DemoRegister from '@demo/pages/DemoRegister';
import {
    MemberAboutPage,
    MemberDashboardPage,
    MemberDirectTeamPage,
    MemberGovernancePage,
    MemberIcoPage,
    MemberInvestmentPage,
    MemberLeadershipPage,
    MemberLendingPage,
    MemberProfilePage,
    MemberRaceTokenPage,
    MemberRewardsPage,
    MemberSelfHoldPage,
    MemberSwapPage,
    MemberTeamPage,
    MemberTransactionsPage,
    MemberVirtualIncomePage,
    MemberWalletPage,
    MemberWithdrawalPage,
} from '@demo/pages/member/MemberScreens';
import DemoLanding from '@demo/pages/DemoLanding';
import MemberLogout from '@demo/pages/MemberLogout';
import { DemoPageProvider } from '@demo/shim/inertia-react';
import MemberExit from '@demo/pages/MemberExit';
import { Navigate, Route, Routes } from 'react-router-dom';

function GuestPage({ name, children }) {
    return <DemoPageProvider routeName={name}>{children}</DemoPageProvider>;
}

export default function App() {
    return (
        <AuthProvider>
            <DemoToastProvider>
                <Routes>
                    <Route path="/" element={<GuestPage name="home"><DemoLanding /></GuestPage>} />
                    <Route path="/login" element={<GuestPage name="login"><DemoLogin /></GuestPage>} />
                    <Route path="/register" element={<GuestPage name="register"><DemoRegister /></GuestPage>} />
                    <Route path="/logout" element={<MemberLogout />} />
                    <Route path="/exit" element={<MemberExit />} />
                    <Route element={<RequireMember />}>
                        <Route path="/dashboard" element={<MemberDashboardPage />} />
                        <Route path="/profile" element={<MemberProfilePage />} />
                        <Route path="/swap" element={<MemberSwapPage />} />
                        <Route path="/race-token" element={<MemberRaceTokenPage />} />
                        <Route path="/ico" element={<MemberIcoPage />} />
                        <Route path="/investment" element={<MemberInvestmentPage />} />
                        <Route path="/transactions" element={<MemberTransactionsPage />} />
                        <Route path="/leadership" element={<MemberLeadershipPage />} />
                        <Route path="/leadership/live-data" element={<MemberLeadershipPage />} />
                        <Route path="/rewards" element={<MemberRewardsPage />} />
                        <Route path="/direct-team" element={<MemberDirectTeamPage />} />
                        <Route path="/team" element={<MemberTeamPage />} />
                        <Route path="/withdrawal" element={<MemberWithdrawalPage />} />
                        <Route path="/wallet" element={<MemberWalletPage />} />
                        <Route path="/deposit" element={<MemberWalletPage />} />
                        <Route path="/about" element={<MemberAboutPage />} />
                        <Route path="/lending" element={<MemberLendingPage />} />
                        <Route path="/governance" element={<MemberGovernancePage />} />
                        <Route path="/virtual-income" element={<MemberVirtualIncomePage />} />
                        <Route path="/self-hold" element={<MemberSelfHoldPage />} />
                    </Route>
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route element={<RequireAdmin />}>
                        <Route path="/admin" element={<OrchidAdminLayout />}>
                            <Route index element={<AdminDashboardHome />} />
                            <Route path=":section" element={<AdminSectionScreen />} />
                        </Route>
                    </Route>
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </DemoToastProvider>
        </AuthProvider>
    );
}