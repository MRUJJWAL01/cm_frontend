import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AppLayout from '../layouts/AppLayout';
import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
import ReportsPage from '../pages/ReportsPage';
import DayBookPage from '../pages/DayBookPage.jsx';
import NotFoundPage from '../pages/NotFoundPage';
import CanteensPage from '../pages/CanteensPage.jsx';
import SuppliersPage from '../pages/SuppliersPage';
import ManagersPage from '../pages/ManagersPage';
import StaffPage from '../pages/StaffPage';
import {useEffect} from 'react';
import PurchasesPage from '../pages/PurchasesPage';
import CreatePurchasePage from '../pages/CreatePurchasePage';
import PurchaseDetailPage from '../pages/PurchaseDetailPage';
import { Loading } from '../components/UI';
import ContractsPage from '../pages/ContractsPage.jsx';
import ChangePasswordPage from '../pages/ChangePasswordPage.jsx';
import ForgotPasswordPage from '../pages/ForgotPasswordPage.jsx';
import ResetPasswordPage from '../pages/ResetPasswordPage.jsx';
import DailySalesPage from '../pages/DailySalesPage.jsx';
import KitchenStockPage from '../pages/KitchenStockPage.jsx';
import GasPage from '../pages/GasPage.jsx';
import ConsumptionPage from '../pages/ConsumptionPage.jsx';
import ExpensesPage from '../pages/ExpensesPage.jsx';
import DailyClosingPage from '../pages/DailyClosingPage.jsx';
import FoodsPage from '../pages/FoodsPage.jsx';
import CategoriesPage from '../pages/CategoriesPage.jsx';
import VendorPaymentsPage from '../pages/VendorPaymentsPage.jsx';
import {isAdmin,isOperational} from '../utils/access';

function SessionGate() {
  const { ready } = useAuth();
  if (!ready) return <div className="full-loader" role="status" aria-live="polite"><Loading label="Verifying session…" /></div>;
  return <Outlet />;
}

function ProtectedRoute() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.mustChangePassword) return <Navigate to="/change-password" replace />;
  return <AppLayout />;
}

function AdminOnly({children}) {
  const {user}=useAuth();
  const allowed=isAdmin(user);
  useEffect(()=>{const logs=console;if(allowed)logs.info('Admin page access allowed');else logs.error('Admin page access denied')},[allowed]);
  return allowed?children:<Navigate to="/dashboard" replace/>;
}

function OperationalOnly({children}) {
  const {user}=useAuth();
  const allowed=isOperational(user);
  useEffect(()=>{const logs=console;if(allowed)logs.info('Operational page access allowed');else logs.error('Operational page access denied')},[allowed]);
  return allowed?children:<Navigate to="/dashboard" replace/>;
}

function LoginRoute() {
  const { user } = useAuth();
  return user ? <Navigate to={user.mustChangePassword ? '/change-password' : '/dashboard'} replace /> : <LoginPage />;
}

export default function AppRoutes() {
  return <Routes>
    <Route element={<SessionGate />}>
      <Route path="/login" element={<LoginRoute />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/change-password" element={<ChangePasswordPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/canteens" element={<AdminOnly><CanteensPage /></AdminOnly>} />
        <Route path="/kitchen-stock" element={<KitchenStockPage />} />
        <Route path="/gas" element={<GasPage />} />
        <Route path="/consumption" element={<ConsumptionPage />} />
        <Route path="/expenses" element={<ExpensesPage />} />
        <Route path="/foods" element={<OperationalOnly><FoodsPage /></OperationalOnly>} />
        <Route path="/categories" element={<OperationalOnly><CategoriesPage /></OperationalOnly>} />
        <Route path="/daily-closing" element={<DailyClosingPage />} />
        <Route path="/daily-sales" element={<DailySalesPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/day-book" element={<DayBookPage />} />
        <Route path="/staff" element={<AdminOnly><StaffPage /></AdminOnly>} />
        <Route path="/contracts" element={<AdminOnly><ContractsPage /></AdminOnly>} />
        <Route path="/managers" element={<AdminOnly><ManagersPage /></AdminOnly>} />
        <Route path="/suppliers" element={<SuppliersPage />} />
        <Route path="/vendor-payments" element={<OperationalOnly><VendorPaymentsPage /></OperationalOnly>} />
        <Route path="/purchases" element={<PurchasesPage />} />
        <Route path="/purchases/new" element={<CreatePurchasePage />} />
        <Route path="/purchases/:id" element={<PurchaseDetailPage />} />
        <Route path="/ingredients" element={<Navigate to="/kitchen-stock" replace />} />
      </Route>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>;
}

