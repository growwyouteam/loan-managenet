import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import ProtectedRoute from './components/auth/ProtectedRoute'
import LoginPage from './pages/auth/LoginPage'
import AdminLayout from './layouts/AdminLayout'
import ShopkeeperLayout from './layouts/ShopkeeperLayout'

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard'
import UserManagement from './pages/admin/UserManagement'
import ShopkeeperManagement from './pages/admin/ShopkeeperManagement'
import BorrowerManagement from './pages/admin/BorrowerManagement'
import LoanOrigination from './pages/admin/LoanOrigination'
import LoanDetails from './pages/admin/LoanDetails'
import KYCVerification from './pages/admin/KYCVerification'
import RepaymentManagement from './pages/admin/RepaymentManagement'
import PenaltiesManagement from './pages/admin/PenaltiesManagement'
import NotificationsManagement from './pages/admin/NotificationsManagement'
import AccountingLedger from './pages/admin/AccountingLedger'
import Reports from './pages/admin/Reports'
import AuditLogs from './pages/admin/AuditLogs'
import SupportTickets from './pages/admin/SupportTickets'
import Configuration from './pages/admin/Configuration'

// Shopkeeper Pages
import ShopkeeperDashboard from './pages/shopkeeper/Dashboard'
import ApplyLoan from './pages/shopkeeper/ApplyLoan'
import LoanTracking from './pages/shopkeeper/LoanTracking'
import CollectPayment from './pages/shopkeeper/CollectPayment'
import CustomerList from './pages/shopkeeper/CustomerList'
import ShopkeeperNotifications from './pages/shopkeeper/Notifications'

function App() {
  const { isAuthenticated, user } = useAuthStore()

  return (
    <Routes>
      {/* Public Routes */}
      <Route 
        path="/login" 
        element={!isAuthenticated ? <LoginPage /> : <Navigate to={user?.role === 'shopkeeper' ? '/shopkeeper' : '/admin'} />} 
      />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin', 'credit_manager', 'collections', 'support', 'verifier']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="shopkeepers" element={<ShopkeeperManagement />} />
        <Route path="borrowers" element={<BorrowerManagement />} />
        <Route path="loans" element={<LoanOrigination />} />
        <Route path="loans/:id" element={<LoanDetails />} />
        <Route path="kyc" element={<KYCVerification />} />
        <Route path="repayments" element={<RepaymentManagement />} />
        <Route path="penalties" element={<PenaltiesManagement />} />
        <Route path="notifications" element={<NotificationsManagement />} />
        <Route path="accounting" element={<AccountingLedger />} />
        <Route path="reports" element={<Reports />} />
        <Route path="audit-logs" element={<AuditLogs />} />
        <Route path="support" element={<SupportTickets />} />
        <Route path="configuration" element={<Configuration />} />
      </Route>

      {/* Shopkeeper Routes */}
      <Route
        path="/shopkeeper"
        element={
          <ProtectedRoute allowedRoles={['shopkeeper']}>
            <ShopkeeperLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ShopkeeperDashboard />} />
        <Route path="apply-loan" element={<ApplyLoan />} />
        <Route path="loans" element={<LoanTracking />} />
        <Route path="collect-payment" element={<CollectPayment />} />
        <Route path="customers" element={<CustomerList />} />
        <Route path="notifications" element={<ShopkeeperNotifications />} />
      </Route>

      {/* Default Redirect */}
      <Route path="/" element={<Navigate to={isAuthenticated ? (user?.role === 'shopkeeper' ? '/shopkeeper' : '/admin') : '/login'} />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default App
