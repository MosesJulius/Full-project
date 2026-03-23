// src/pages/Purchases.jsx
import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable.js';
import Modal from '../components/common/Modal.js';
import PurchaseOrderForm from '../components/purchases/PurchaseOrderForm.js';
import { purchaseService } from '../services/api.js';

const Purchases = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [purchaseOrders, setPurchaseOrders] = useState({ data: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPurchaseOrders();
  }, []);

  const fetchPurchaseOrders = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await purchaseService.getAll();
      setPurchaseOrders({ data: res.data });
    } catch (err) {
      console.error('Error fetching purchase orders', err);
      setError('Failed to load purchase orders');
    } finally {
      setIsLoading(false);
    }
  };

  const columns = [
    { key: 'poNumber', header: 'PO Number' },
    { key: 'supplierName', header: 'Supplier' },
    { 
      key: 'orderDate', 
      header: 'Order Date',
      render: (po) => new Date(po.orderDate).toLocaleDateString()
    },
    { 
      key: 'totalAmount', 
      header: 'Total Amount',
      render: (po) => `$${po.totalAmount?.toFixed(2)}`
    },
    { 
      key: 'status', 
      header: 'Status',
      render: (po) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          po.status === 'received' 
            ? 'bg-green-100 text-green-800'
            : po.status === 'partial'
            ? 'bg-yellow-100 text-yellow-800'
            : po.status === 'draft'
            ? 'bg-gray-100 text-gray-800'
            : 'bg-blue-100 text-blue-800'
        }`}>
          {po.status}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Purchase Orders</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage supplier purchases and orders
          </p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
        >
          New Purchase Order
        </button>
      </div>

      <DataTable
        columns={columns}
        data={purchaseOrders?.data || []}
        isLoading={isLoading}
        actions={false}
      />

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="New Purchase Order"
      >
        <PurchaseOrderForm
          onSuccess={async (newPurchaseOrder) => {
            try {
              await purchaseService.createOrder(newPurchaseOrder);
              await fetchPurchaseOrders();
            } catch (err) {
              console.error('Failed to create purchase order', err);
              setError('Failed to create purchase order');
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
export default Purchases;