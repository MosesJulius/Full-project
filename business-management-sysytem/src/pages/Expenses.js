// src/pages/Expenses.jsx
import React, { useState, useCallback, useEffect } from 'react';
import DataTable from '../components/common/DataTable.js';
import Modal from '../components/common/Modal.js';
import ExpenseForm from '../components/expenses/ExpenseForm.js';
import { expenseService } from '../services/api.js';

const Expenses = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [expenses, setExpenses] = useState({ data: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await expenseService.getAll();
      setExpenses({ data: res.data });
    } catch (err) {
      console.error('Error fetching expenses', err);
      setError('Failed to load expenses');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApproveExpense = useCallback(async (expenseId) => {
    try {
      await expenseService.approve(expenseId);
      await fetchExpenses();
    } catch (err) {
      console.error('Error approving expense', err);
      setError('Failed to approve expense');
    }
  }, []);

  const columns = [
    { key: 'expenseNumber', header: 'Expense #' },
    { 
      key: 'expenseDate', 
      header: 'Date',
      render: (expense) => new Date(expense.expenseDate).toLocaleDateString()
    },
    { key: 'categoryName', header: 'Category' },
    { 
      key: 'amount', 
      header: 'Amount',
      render: (expense) => `$${expense.amount?.toFixed(2)}`
    },
    { key: 'description', header: 'Description' },
    { 
      key: 'status', 
      header: 'Status',
      render: (expense) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          expense.status === 'approved' 
            ? 'bg-green-100 text-green-800'
            : expense.status === 'pending'
            ? 'bg-yellow-100 text-yellow-800'
            : 'bg-red-100 text-red-800'
        }`}>
          {expense.status}
        </span>
      )
    }
  ];

  const handleApprove = (expense) => {
    if (window.confirm(`Approve expense ${expense.expenseNumber}?`)) {
      handleApproveExpense(expense.id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Expenses</h1>
          <p className="mt-1 text-sm text-gray-600">
            Track and manage business expenses
          </p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
        >
          Record Expense
        </button>
      </div>

      <DataTable
        columns={columns}
        data={expenses?.data || []}
        isLoading={isLoading}
        onEdit={(expense) => expense.status === 'pending' && handleApprove(expense)}
        actions={true}
      />

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="Record Expense"
      >
        <ExpenseForm
          onSuccess={async (newExpense) => {
            try {
              await expenseService.create(newExpense);
              await fetchExpenses();
            } catch (err) {
              console.error('Failed to create expense', err);
              setError('Failed to create expense');
            } finally {
              setIsFormOpen(false);
            }
          }}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>
    </div>
  );
}
export default Expenses;