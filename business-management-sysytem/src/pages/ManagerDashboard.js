import React from 'react';
import { useAuth } from '../context/AuthContext.js';
import { Link, useNavigate } from 'react-router-dom';

const ManagerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-800">Manager Portal</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-700 text-right">
                <div className="font-semibold">{user?.firstName} {user?.lastName}</div>
                <div className="text-gray-500">{user?.email}</div>
              </div>
              <button onClick={handleLogout} className="px-3 py-2 bg-red-600 text-white rounded">Logout</button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 px-4">
        <h2 className="text-3xl font-bold mb-4">Manager Dashboard</h2>
        <p className="text-gray-600 mb-6">Quick actions for financial oversight and approvals.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-semibold mb-2">Financial Reports</h3>
            <p className="text-sm text-gray-600 mb-4">Generate and export Profit & Loss, Balance Sheet, Cash Flow.</p>
            <Link to="/reports" className="inline-block px-4 py-2 bg-indigo-600 text-white rounded">Open Reports</Link>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-semibold mb-2">Bank Reconciliation</h3>
            <p className="text-sm text-gray-600 mb-4">Review and approve reconciliation items started by the team.</p>
            <Link to="/accountant/reconciliation" className="inline-block px-4 py-2 bg-blue-600 text-white rounded">Review Reconciliations</Link>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-semibold mb-2">Purchases Approval</h3>
            <p className="text-sm text-gray-600 mb-4">Approve purchase orders and payment of supplier invoices.</p>
            <Link to="/purchases" className="inline-block px-4 py-2 bg-green-600 text-white rounded">Manage Purchases</Link>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-semibold mb-2">Sales Approval</h3>
            <p className="text-sm text-gray-600 mb-4">Review and approve sales orders and payments.</p>
            <Link to="/sales" className="inline-block px-4 py-2 bg-yellow-600 text-white rounded">Manage Sales</Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ManagerDashboard;
