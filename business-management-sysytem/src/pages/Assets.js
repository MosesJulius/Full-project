import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DataTable from '../components/common/DataTable.js';
import Modal from '../components/common/Modal.js';
import AssetForm from '../components/assets/AssetForm.js';
import { assetService } from '../services/api.js';

const Assets = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [assets, setAssets] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const loadAssets = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await assetService.getAll();
      setAssets(response.data || []);
    } catch (error) {
      console.error('Failed to load assets', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAssets();
  }, [loadAssets]);

  const columns = useMemo(() => [
    { key: 'assetNumber', header: 'Asset #' },
    { key: 'name', header: 'Name' },
    { key: 'category', header: 'Category' },
    { 
      key: 'purchaseCost', 
      header: 'Purchase Cost',
      render: (asset) => `$${Number(asset.purchaseCost ?? 0).toFixed(2)}`
    },
    { 
      key: 'currentValue', 
      header: 'Current Value',
      render: (asset) => `$${Number(asset.currentValue ?? 0).toFixed(2)}`
    },
    { 
      key: 'status', 
      header: 'Status',
      render: (asset) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          asset.status === 'active' 
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
        }`}>
          {asset.status}
        </span>
      )
    },
    {
      key: 'actions',
      header: '',
      render: (asset) => (
        <div className="text-right">
          <button
            onClick={() => navigate(`/assets/${asset.id}`)}
            className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
          >
            View schedule
          </button>
        </div>
      )
    }
  ], [navigate]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Assets</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage company fixed assets and track depreciation schedules.
          </p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
        >
          Add Asset
        </button>
      </div>

      <DataTable
        columns={columns}
        data={assets}
        isLoading={isLoading}
        showActions={false}
      />

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="Add New Asset"
      >
        <AssetForm
          onSuccess={() => setIsFormOpen(false)}
          onCancel={() => setIsFormOpen(false)}
          onCreated={loadAssets}
        />
      </Modal>
    </div>
  );
};

export default Assets;
// src/pages/Assets.jsx