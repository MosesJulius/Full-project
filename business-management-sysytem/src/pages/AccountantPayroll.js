import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.js';
import { useNavigate } from 'react-router-dom';
import { payrollService } from '../services/api.js';
import DataTable from '../components/common/DataTable.js';
import Modal from '../components/common/Modal.js';
import PayrollForm from '../components/payroll/PayrollForm.js';

const AccountantPayroll = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [payrollEntries, setPayrollEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedPayroll, setSelectedPayroll] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    if (user?.role !== 'ACCOUNTANT') {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const fetchPayrollEntries = async () => {
    try {
      setLoading(true);
      const response = await payrollService.getPayrollEntries?.() || { data: [] };
      setPayrollEntries(response.data || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching payroll entries:', err);
      setError('Failed to load payroll entries');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayrollEntries();
  }, []);

  const handleEdit = (payroll) => {
    setSelectedPayroll(payroll);
    setIsEditMode(true);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setSelectedPayroll(null);
    setIsEditMode(false);
    setIsFormOpen(true);
  };

  const handleFormSuccess = async () => {
    await fetchPayrollEntries();
    setIsFormOpen(false);
    setSelectedPayroll(null);
  };

  const columns = [
    { key: 'id', header: 'Entry #' },
    {
      key: 'month',
      header: 'Month',
      render: (entry) => entry.month || 'N/A'
    },
    {
      key: 'employeeName',
      header: 'Employee',
      render: (entry) => `${entry.firstName || ''} ${entry.lastName || ''}`.trim() || 'Unknown'
    },
    {
      key: 'baseSalary',
      header: 'Base Salary',
      render: (entry) => `$${parseFloat(entry.baseSalary || 0).toFixed(2)}`
    },
    {
      key: 'netSalary',
      header: 'Net Salary',
      render: (entry) => `$${parseFloat(entry.netSalary || 0).toFixed(2)}`
    },
    {
      key: 'paymentMethod',
      header: 'Payment Method',
      render: (entry) => entry.paymentMethod || 'N/A'
    },
    {
      key: 'status',
      header: 'Status',
      render: (entry) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          entry.status === 'paid'
            ? 'bg-green-100 text-green-800'
            : entry.status === 'pending'
            ? 'bg-yellow-100 text-yellow-800'
            : 'bg-gray-100 text-gray-800'
        }`}>
          {entry.status || 'Draft'}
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
              <h1 className="text-3xl font-bold text-gray-900">Payroll Management</h1>
              <p className="mt-1 text-sm text-gray-600">Manage employee salary and payroll entries</p>
            </div>
            <button
              onClick={handleAddNew}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium"
            >
              + Add Payroll Entry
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
            <p className="text-gray-600">Loading payroll entries...</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            {payrollEntries.length === 0 ? (
              <div className="p-6 text-center text-gray-600">
                No payroll entries found. Click "Add Payroll Entry" to create one.
              </div>
            ) : (
              <DataTable
                columns={columns}
                data={payrollEntries}
                onEdit={handleEdit}
                actions={true}
              />
            )}
          </div>
        )}
      </div>

      {/* Form Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedPayroll(null);
        }}
        title={isEditMode ? 'Edit Payroll Entry' : 'Add Payroll Entry'}
        size="lg"
      >
        <PayrollForm
          onSuccess={handleFormSuccess}
          onCancel={() => {
            setIsFormOpen(false);
            setSelectedPayroll(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default AccountantPayroll;
