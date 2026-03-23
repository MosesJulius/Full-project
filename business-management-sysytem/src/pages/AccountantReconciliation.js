import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.js';
import { useNavigate } from 'react-router-dom';
import { bankService } from '../services/api.js';
import DataTable from '../components/common/DataTable.js';
import Modal from '../components/common/Modal.js';

const AccountantReconciliation = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [reconciliations, setReconciliations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReconciliation, setSelectedReconciliation] = useState(null);
  const [editData, setEditData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user?.role !== 'ACCOUNTANT') {
      navigate('/');
    }
  }, [user, navigate]);

  const fetchReconciliations = async () => {
    try {
      setLoading(true);
      const response = await bankService.getReconciliations();
      setReconciliations(response.data || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching reconciliations:', err);
      setError('Failed to load reconciliations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReconciliations();
  }, []);

  const handleEdit = (reconciliation) => {
    setSelectedReconciliation(reconciliation);
    setEditData(reconciliation);
    setIsModalOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!editData) return;
    try {
      setIsSubmitting(true);
      // Update reconciliation logic here
      console.log('Updating reconciliation:', editData);
      await fetchReconciliations();
      setIsModalOpen(false);
      setSelectedReconciliation(null);
    } catch (err) {
      console.error('Error updating reconciliation:', err);
      setError('Failed to update reconciliation');
    } finally {
      setIsSubmitting(false);
    }
  };

  const columns = [
    { key: 'id', header: 'ID' },
    { key: 'bankName', header: 'Bank Name' },
    { key: 'accountNumber', header: 'Account Number' },
    {
      key: 'reconciliationDate',
      header: 'Date',
      render: (rec) => new Date(rec.reconciliationDate).toLocaleDateString()
    },
    {
      key: 'status',
      header: 'Status',
      render: (rec) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          rec.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
        }`}>
          {rec.status}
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
              <h1 className="text-3xl font-bold text-gray-900">Bank Reconciliation</h1>
              <p className="mt-1 text-sm text-gray-600">Manage bank reconciliation records</p>
            </div>
            <button
              onClick={() => navigate('/accountant/reconciliation/new')}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
            >
              + New Reconciliation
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
            <p className="text-gray-600">Loading reconciliations...</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <DataTable
              columns={columns}
              data={reconciliations}
              onEdit={handleEdit}
              actions={true}
            />
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedReconciliation(null);
          setEditData(null);
        }}
        title="Edit Reconciliation"
      >
        {editData && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Bank Name</label>
              <input
                type="text"
                value={editData.bankName || ''}
                onChange={(e) => setEditData({ ...editData, bankName: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Status</label>
              <select
                value={editData.status || ''}
                onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setSelectedReconciliation(null);
                }}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                disabled={isSubmitting}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                {isSubmitting ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AccountantReconciliation;
