import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.js';
import { useNavigate } from 'react-router-dom';
import { expenseService } from '../services/api.js';
import DataTable from '../components/common/DataTable.js';
import Modal from '../components/common/Modal.js';
import ExpenseForm from '../components/expenses/ExpenseForm.js';

const AccountantExpenses = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    if (user?.role !== 'ACCOUNTANT') {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const response = await expenseService.getAll();
      setExpenses(response.data || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching expenses:', err);
      setError('Failed to load expenses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleEdit = (expense) => {
    setSelectedExpense(expense);
    setIsEditMode(true);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setSelectedExpense(null);
    setIsEditMode(false);
    setIsFormOpen(true);
  };

  const handleFormSuccess = async () => {
    await fetchExpenses();
    setIsFormOpen(false);
    setSelectedExpense(null);
  };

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
      render: (expense) => `$${parseFloat(expense.amount).toFixed(2)}`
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

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Expense Management</h1>
              <p className="mt-1 text-sm text-gray-600">Record, view and manage business expenses</p>
            </div>
            <button
              onClick={handleAddNew}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 font-medium"
            >
              + Record Expense
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading expenses...</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <DataTable
              columns={columns}
              data={expenses}
              onEdit={handleEdit}
              actions={true}
            />
          </div>
        )}
      </div>

      {/* Form Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedExpense(null);
        }}
        title={isEditMode ? 'Edit Expense' : 'Record Expense'}
      >
        <ExpenseForm
          onSuccess={handleFormSuccess}
          onCancel={() => {
            setIsFormOpen(false);
            setSelectedExpense(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default AccountantExpenses;
