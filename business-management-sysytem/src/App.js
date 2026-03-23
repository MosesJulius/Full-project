// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/common/Layout.js';
import Dashboard from './pages/Dashboard.js';
import Login from './pages/Login.js';
import ForgotPassword from './pages/ForgotPassword.js';
import ResetPassword from './pages/ResetPassword.js';
import POS from './pages/POS.js';
import Products from './pages/Products.js';
import Sales from './pages/Sales.js';
import Users from './pages/Users.js';
import Purchases from './pages/Purchases.js';
import Expenses from './pages/Expenses.js';
import Payroll from './pages/Payroll.js';
import Assets from './pages/Assets.js';
import AssetSchedule from './pages/AssetSchedule.js';
import Banking from './pages/Banking.js';
import Reports from './pages/Report.js';
import Inventory from './pages/Inventory.js';
import UserForm from './components/users/UserForm.js';
import ProductForm from './components/inventory/ProductForm.js';
import ExpenseForm from './components/expenses/ExpenseForm.js';
import PurchaseOrderForm from './components/purchases/PurchaseOrderForm.js';
import PayrollForm from './components/payroll/PayrollForm.js';
import OverheadForm from './components/overheads/OverheadForm.js';
import POSForm from './components/pos/POSForm.js';
import AccountantDashboard from './pages/AccountantDashboard.js';
import AccountantReconciliation from './pages/AccountantReconciliation.js';
import AccountantExpenses from './pages/AccountantExpenses.js';
import AccountantPayroll from './pages/AccountantPayroll.js';
import ManagerDashboard from './pages/ManagerDashboard.js';
import { useAuth } from './context/AuthContext.js';
import './App.css';

// Component to handle protected routes
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Component for role-based root navigation
const RootRedirect = () => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If user is ACCOUNTANT, redirect to accountant dashboard
  if (user?.role === 'ACCOUNTANT') {
    return <Navigate to="/accountant-dashboard" replace />;
  }

  // Otherwise, redirect to main dashboard
  return <Navigate to="/dashboard" replace />;
};

function App() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <Router future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/user/new" element={<UserForm />} />
        <Route path="/product/new" element={<ProductForm onSuccess={() => window.history.back()} onCancel={() => window.history.back()} />} />
        <Route path="/expense/new" element={<ExpenseForm onSuccess={() => window.history.back()} onCancel={() => window.history.back()} />} />
        <Route path="/purchase/new" element={<PurchaseOrderForm onSuccess={() => window.history.back()} onCancel={() => window.history.back()} />} />
        <Route path="/payroll/new" element={<PayrollForm onSuccess={() => window.history.back()} onCancel={() => window.history.back()} />} />
        <Route path="/overhead/new" element={<OverheadForm onSuccess={() => window.history.back()} onCancel={() => window.history.back()} />} />
        <Route path="/pos/new" element={<POSForm onSuccess={() => window.history.back()} onCancel={() => window.history.back()} />} />

        {/* Accountant Routes (Protected - Requires Authentication & ACCOUNTANT Role) */}
        <Route path="/accountant-dashboard" element={<ProtectedRoute><AccountantDashboard /></ProtectedRoute>} />
        <Route path="/accountant/reconciliation" element={<ProtectedRoute><AccountantReconciliation /></ProtectedRoute>} />
        <Route path="/accountant/expenses" element={<ProtectedRoute><AccountantExpenses /></ProtectedRoute>} />
        <Route path="/accountant/payroll" element={<ProtectedRoute><AccountantPayroll /></ProtectedRoute>} />
        <Route path="/accountant/reconciliation/new" element={<ProtectedRoute><Banking /></ProtectedRoute>} />
        <Route path="/accountant/expenses/new" element={<ProtectedRoute><ExpenseForm onSuccess={() => window.history.back()} onCancel={() => window.history.back()} /></ProtectedRoute>} />
        <Route path="/accountant/payroll/new" element={<ProtectedRoute><PayrollForm onSuccess={() => window.history.back()} onCancel={() => window.history.back()} /></ProtectedRoute>} />

        {/* Manager Routes (Protected - Requires Authentication & MANAGER Role) */}
        <Route path="/manager-dashboard" element={<ProtectedRoute><ManagerDashboard /></ProtectedRoute>} />
        {/* Root route */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* Protected Routes inside Layout */}
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/pos" element={<POS />} />
          <Route path="/products" element={<Products />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/users" element={<Users />} />
          <Route path="/purchases" element={<Purchases />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/payroll" element={<Payroll />} />
          <Route path="/assets" element={<Assets />} />
          <Route path="/assets/:assetId" element={<AssetSchedule />} />
          <Route path="/banking" element={<Banking />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/reports" element={<Reports />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
