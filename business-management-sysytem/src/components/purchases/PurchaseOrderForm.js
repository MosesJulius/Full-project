import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { purchaseService } from '../../services/api.js';

const PurchaseOrderForm = ({ onSuccess, onCancel }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [suppliers, setSuppliers] = useState([]);
  const [loadingSuppliers, setLoadingSuppliers] = useState(true);
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      supplierId: '',
      orderDate: new Date().toISOString().split('T')[0],
      items: []
    }
  });

  // Fetch suppliers on component mount
  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        setLoadingSuppliers(true);
        const response = await purchaseService.getSuppliers?.() || { data: [] };
        setSuppliers(response.data || []);
      } catch (err) {
        console.error('Error fetching suppliers:', err);
        setSuppliers([]);
      } finally {
        setLoadingSuppliers(false);
      }
    };
    fetchSuppliers();
  }, []);

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      setError(null);
      await purchaseService.createOrder(data);
      onSuccess?.();
    } catch (err) {
      console.error('Error creating purchase order:', err);
      setError(err.response?.data?.message || 'Failed to create purchase order');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700">Supplier *</label>
        <select
          {...register('supplierId', { required: 'Supplier is required' })}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          disabled={loadingSuppliers}
        >
          <option value="">{loadingSuppliers ? 'Loading suppliers...' : 'Select Supplier'}</option>
          {suppliers.map((sup) => (
            <option key={sup.id} value={sup.id}>
              {sup.name}
            </option>
          ))}
        </select>
        {errors.supplierId && <p className="text-red-500 text-sm mt-1">{errors.supplierId.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Order Date *</label>
        <input
          type="date"
          {...register('orderDate', { required: 'Order date is required' })}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
        {errors.orderDate && <p className="text-red-500 text-sm mt-1">{errors.orderDate.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Expected Delivery Date</label>
        <input
          type="date"
          {...register('expectedDeliveryDate')}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50"
        >
          {isSubmitting ? 'Creating...' : 'Create Purchase Order'}
        </button>
      </div>
    </form>
  );
};

export default PurchaseOrderForm; 