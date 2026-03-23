import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.js';
import { useNavigate, Link } from 'react-router-dom';

const AccountantDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    reconciliations: 0,
    expenses: 0,
    payroll: 0,
    pending: 0
  });

  useEffect(() => {
    // Check if user is accountant, if not redirect to main dashboard
    if (user && user?.role !== 'ACCOUNTANT') {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">Accountant Portal</h1>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-sm text-gray-700">
                <p className="font-semibold">{user?.firstName} {user?.lastName}</p>
                <p className="text-gray-500">{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full py-6 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
          <p className="mt-2 text-gray-600">Welcome to your Accountant Dashboard</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Reconciliations</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.reconciliations}</p>
              </div>
              <div className="text-blue-600 text-4xl">📊</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Expenses</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.expenses}</p>
              </div>
              <div className="text-red-600 text-4xl">💰</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Payroll Entries</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.payroll}</p>
              </div>
              <div className="text-green-600 text-4xl">💵</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Pending Actions</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.pending}</p>
              </div>
              <div className="text-yellow-600 text-4xl">⚠️</div>
            </div>
          </div>
        </div>

        {/* Main Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Reconciliation Section */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
              <h2 className="text-xl font-bold text-white">Bank Reconciliation</h2>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-gray-600 text-sm">Manage and view bank reconciliation records. Match transactions between your bank statements and records.</p>
              <div className="space-y-2">
                <Link
                  to="/accountant/reconciliation"
                  className="block w-full px-4 py-2 text-center bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 font-medium transition"
                >
                  View Reconciliation
                </Link>
                <Link
                  to="/accountant/reconciliation/new"
                  className="block w-full px-4 py-2 text-center bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition"
                >
                  + New Reconciliation
                </Link>
              </div>
            </div>
          </div>

          {/* Expenses Section */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
            <div className="bg-gradient-to-r from-red-500 to-red-600 px-6 py-4">
              <h2 className="text-xl font-bold text-white">Expense Management</h2>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-gray-600 text-sm">Record, view and manage all business expenses. Track spending by category and status.</p>
              <div className="space-y-2">
                <Link
                  to="/accountant/expenses"
                  className="block w-full px-4 py-2 text-center bg-red-50 text-red-600 rounded-md hover:bg-red-100 font-medium transition"
                >
                  View Expenses
                </Link>
                <Link
                  to="/accountant/expenses/new"
                  className="block w-full px-4 py-2 text-center bg-red-600 text-white rounded-md hover:bg-red-700 font-medium transition"
                >
                  + Record Expense
                </Link>
              </div>
            </div>
          </div>

          {/* Payroll Section */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
            <div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4">
              <h2 className="text-xl font-bold text-white">Payroll Management</h2>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-gray-600 text-sm">Manage employee salary and payroll entries. Process payments and review payroll records.</p>
              <div className="space-y-2">
                <Link
                  to="/accountant/payroll"
                  className="block w-full px-4 py-2 text-center bg-green-50 text-green-600 rounded-md hover:bg-green-100 font-medium transition"
                >
                  View Payroll
                </Link>
                <Link
                  to="/accountant/payroll/new"
                  className="block w-full px-4 py-2 text-center bg-green-600 text-white rounded-md hover:bg-green-700 font-medium transition"
                >
                  + Add Payroll Entry
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Navigation</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link to="/accountant/reconciliation" className="text-indigo-600 hover:text-indigo-900 font-medium flex items-center gap-2">
              <span>→</span> Bank Reconciliation
            </Link>
            <Link to="/accountant/expenses" className="text-indigo-600 hover:text-indigo-900 font-medium flex items-center gap-2">
              <span>→</span> All Expenses
            </Link>
            <Link to="/accountant/payroll" className="text-indigo-600 hover:text-indigo-900 font-medium flex items-center gap-2">
              <span>→</span> Payroll Records
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-4 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-gray-600 text-center">© 2025 Business Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default AccountantDashboard;
