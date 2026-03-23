// src/pages/Banking.jsx
import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable.js';
import Modal from '../components/common/Modal.js';

const Banking = () => {
  const [isReconciliationOpen, setIsReconciliationOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState('');
  // Bank data from API
  const [bankAccounts, setBankAccounts] = useState({ data: [] });
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    fetchBankAccounts();
  }, []);

  const fetchBankAccounts = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await fetch('/api/bank-reconciliation');
      // fallback to service if needed; try to parse
      const data = await res.json();
      setBankAccounts({ data });
    } catch (err) {
      console.error('Error fetching bank accounts', err);
      setError('Failed to load bank accounts');
    } finally {
      setIsLoading(false);
    }
  };

  const startReconciliation = async () => {
    if (!selectedAccount) {
      setError('Select an account to reconcile');
      return;
    }
    try {
      setError(null);
      await fetch('/api/bank-reconciliation/start', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ accountId: selectedAccount }) });
      await fetchBankAccounts();
    } catch (err) {
      console.error('Error starting reconciliation', err);
      setError('Failed to start reconciliation');
    } finally {
      setIsReconciliationOpen(false);
    }
  };

  const columns = [
    { key: 'transactionDate', header: 'Date' },
    { key: 'description', header: 'Description' },
    { key: 'referenceNumber', header: 'Reference' },
    { 
      key: 'debitAmount', 
      header: 'Debit',
      render: (transaction) => transaction.debitAmount > 0 ? `$${transaction.debitAmount}` : '-'
    },
    { 
      key: 'creditAmount', 
      header: 'Credit',
      render: (transaction) => transaction.creditAmount > 0 ? `$${transaction.creditAmount}` : '-'
    },
    { 
      key: 'isReconciled', 
      header: 'Reconciled',
      render: (transaction) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          transaction.isReconciled 
            ? 'bg-green-100 text-green-800'
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          {transaction.isReconciled ? 'Yes' : 'No'}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Banking</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage bank accounts and reconciliation
          </p>
        </div>
        <button
          onClick={() => setIsReconciliationOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
        >
          Start Reconciliation
        </button>
      </div>

      {/* Bank Accounts Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {bankAccounts.data.slice(0, 3).map((account) => (
          <div key={account.id} className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">{account.accountName || account.name || 'Account'}</h3>
            <p className="text-2xl font-semibold text-green-600">${Number(account.balance || 0).toLocaleString()}</p>
            <p className="text-sm text-gray-500">Last reconciled: {account.lastReconciledDate || 'N/A'}</p>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Recent Transactions
          </h3>
          <DataTable
            columns={columns}
            data={transactions}
            isLoading={isLoading}
            actions={false}
          />
        </div>
      </div>

      <Modal
        isOpen={isReconciliationOpen}
        onClose={() => setIsReconciliationOpen(false)}
        title="Start Bank Reconciliation"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Bank Account</label>
            <select
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              value={selectedAccount}
              onChange={(e) => setSelectedAccount(e.target.value)}
            >
              <option value="">Select Account</option>
              <option value="main">Main Account</option>
              <option value="operating">Operating Account</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Statement Balance</label>
            <input
              type="number"
              step="0.01"
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="0.00"
            />
          </div>
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setIsReconciliationOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              onClick={() => startReconciliation()}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
            >
              Start Reconciliation
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
export default Banking;