import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AppLayout from '../layouts/AppLayout';
import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
import CategoriesPage from '../pages/CategoriesPage';
import FoodsPage from '../pages/FoodsPage';
import MembersPage from '../pages/MembersPage';
import InventoryPage from '../pages/InventoryPage';
import StockLedgerPage from '../pages/StockLedgerPage';
import OrdersPage from '../pages/OrdersPage';
import CreateOrderPage from '../pages/CreateOrderPage';
import OrderDetailPage from '../pages/OrderDetailPage';
import PaymentsPage from '../pages/PaymentsPage';
import InvoicesPage from '../pages/InvoicesPage';
import InvoiceDetailPage from '../pages/InvoiceDetailPage';
import ReportsPage from '../pages/ReportsPage';
import NotFoundPage from '../pages/NotFoundPage';
import { SuppliersPage, ProductionPage } from '../pages/SecondaryModules';
import StaffPage from '../pages/StaffPage';
import IngredientsPage from '../pages/IngredientsPage';
import RecipesPage from '../pages/RecipesPage';
import PurchasesPage from '../pages/PurchasesPage';
import CreatePurchasePage from '../pages/CreatePurchasePage';
import PurchaseDetailPage from '../pages/PurchaseDetailPage';
import CanteensPage from '../pages/CanteensPage';
import ContractsPage from '../pages/ContractsPage';
import { Loading } from '../components/UI';

function SessionGate() {
  const { ready } = useAuth();
  if (!ready) return <div className="full-loader" role="status" aria-live="polite"><Loading label="Verifying session…" /></div>;
  return <Outlet />;
}

function ProtectedRoute() {
  const { user } = useAuth();
  return user ? <AppLayout /> : <Navigate to="/login" replace />;
}

function LoginRoute() {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : <LoginPage />;
}

export default function AppRoutes() {
  return <Routes>
    <Route element={<SessionGate />}>
      <Route path="/login" element={<LoginRoute />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/canteens" element={<CanteensPage />} />
        <Route path="/contracts" element={<ContractsPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/foods" element={<FoodsPage />} />
        <Route path="/members" element={<MembersPage />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/inventory/ledger" element={<StockLedgerPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/orders/new" element={<CreateOrderPage />} />
        <Route path="/orders/:id" element={<OrderDetailPage />} />
        <Route path="/payments" element={<PaymentsPage />} />
        <Route path="/invoices" element={<InvoicesPage />} />
        <Route path="/invoices/order/:orderId" element={<InvoiceDetailPage byOrder />} />
        <Route path="/invoices/:id" element={<InvoiceDetailPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/staff" element={<StaffPage />} />
        <Route path="/suppliers" element={<SuppliersPage />} />
        <Route path="/purchases" element={<PurchasesPage />} />
        <Route path="/purchases/new" element={<CreatePurchasePage />} />
        <Route path="/purchases/:id" element={<PurchaseDetailPage />} />
        <Route path="/ingredients" element={<IngredientsPage />} />
        <Route path="/recipes" element={<RecipesPage />} />
        <Route path="/production" element={<ProductionPage />} />
      </Route>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>;
}
