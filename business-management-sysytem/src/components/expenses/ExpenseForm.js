import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { expenseService } from '../../services/api.js';

const ExpenseForm = ({ onSuccess, onCancel }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const categories = [
    { id: "550e8400-e29b-41d4-a716-446655440000", name: "Food" },
    { id: "1c2d3e4f-5678-90ab-cdef-1234567890ab", name: "Transport" },
    { id: "2f3g4h5i-6789-01ab-cdef-2345678901bc", name: "Utilities" },
    { id: "3g4h5i6j-7890-12ab-cdef-3456789012cd", name: "Office Supplies" },
    { id: "4h5i6j7k-8901-23ab-cdef-4567890123de", name: "Miscellaneous" }
  ];

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    console.log('Submitting expense:', data);
    const token = localStorage.getItem('token');
    console.log('Token:', token);

    if (!token) {
      setError('You are not logged in. Please log in first.');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);

      const response = await expenseService.create(data);
      console.log('📥 Expense created successfully:', response.data);
      onSuccess?.();
    } catch (err) {
      console.error('Error creating expense:', err);
      setError(
        err.response?.data?.message || 
        err.response?.statusText || 
        err.message || 
        'Failed to create expense'
      );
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

      {/* Date & Category */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Expense Date *</label>
          <input
            type="date"
            {...register('expenseDate', { required: 'Date is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.expenseDate && <p className="text-red-500 text-sm mt-1">{errors.expenseDate.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Category *</label>
          <select
            {...register('categoryId', { required: 'Category is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="">Select Category</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          {errors.categoryId && <p className="text-red-500 text-sm mt-1">{errors.categoryId.message}</p>}
        </div>
      </div>

      {/* Amount */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Amount *</label>
        <input
          type="number"
          step="0.01"
          {...register('amount', { required: 'Amount is required', min: { value: 0, message: 'Must be positive' } })}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
        {errors.amount && <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>}
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Description *</label>
        <input
          type="text"
          {...register('description', { required: 'Description is required' })}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
      </div>

      {/* Payment & Reference */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Payment Method</label>
          <select
            {...register('paymentMethod')}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="cash">Cash</option>
            <option value="bank_transfer">Bank Transfer</option>
            <option value="credit_card">Credit Card</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Reference Number</label>
          <input
            type="text"
            {...register('referenceNumber')}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>
      </div>

      {/* Buttons */}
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
          {isSubmitting ? 'Recording...' : 'Record Expense'}
        </button>
      </div>
    </form>
  );
};

export default ExpenseForm;
