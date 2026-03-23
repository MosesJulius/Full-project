import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';

const OverheadForm = ({ onSuccess, onCancel }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      overheadDate: new Date().toISOString().split('T')[0],
      category: '',
      description: '',
      amount: 0,
      paymentMethod: 'bank_transfer',
      referenceNumber: '',
      notes: ''
    }
  });

  const overheadCategories = [
    { value: 'rent', label: 'Rent / Lease' },
    { value: 'utilities', label: 'Utilities (Electricity, Water, Gas)' },
    { value: 'internet', label: 'Internet & Telecommunications' },
    { value: 'maintenance', label: 'Maintenance & Repairs' },
    { value: 'insurance', label: 'Insurance' },
    { value: 'office_supplies', label: 'Office Supplies' },
    { value: 'cleaning', label: 'Cleaning & Janitorial' },
    { value: 'security', label: 'Security Services' },
    { value: 'depreciation', label: 'Depreciation' },
    { value: 'administrative', label: 'Administrative Salaries' },
    { value: 'advertising', label: 'Advertising & Marketing' },
    { value: 'professional_fees', label: 'Professional Fees (Legal, Accounting)' },
    { value: 'travel', label: 'Travel & Transportation' },
    { value: 'training', label: 'Staff Training & Development' },
    { value: 'licenses', label: 'Licenses & Permits' },
    { value: 'other', label: 'Other' }
  ];

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      setError(null);

      // Prepare payload
      const payload = {
        overheadDate: data.overheadDate,
        category: data.category,
        description: data.description,
        amount: parseFloat(data.amount),
        paymentMethod: data.paymentMethod,
        referenceNumber: data.referenceNumber,
        notes: data.notes,
        status: 'recorded'
      };

      // For now, log the data - backend API endpoint can be added later
      console.log('Overhead recorded:', payload);
      
      // Call backend API if available
      const response = await fetch('http://localhost:8080/api/overheads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Failed to record overhead');
      }

      onSuccess?.();
    } catch (err) {
      console.error('Error recording overhead:', err);
      setError(err.message || 'Failed to record overhead cost');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Date and Category */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Overhead Date *</label>
          <input
            type="date"
            {...register('overheadDate', { required: 'Date is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.overheadDate && <p className="text-red-500 text-sm mt-1">{errors.overheadDate.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Category *</label>
          <select
            {...register('category', { required: 'Category is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="">Select Category</option>
            {overheadCategories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
          {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Description *</label>
        <input
          type="text"
          {...register('description', { required: 'Description is required' })}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          placeholder="e.g., Monthly office rent for main branch"
        />
        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
      </div>

      {/* Amount and Payment Method */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Amount *</label>
          <input
            type="number"
            step="0.01"
            {...register('amount', {
              required: 'Amount is required',
              min: { value: 0, message: 'Must be positive' }
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            placeholder="0.00"
          />
          {errors.amount && <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Payment Method *</label>
          <select
            {...register('paymentMethod', { required: 'Payment method is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="bank_transfer">Bank Transfer</option>
            <option value="cash">Cash</option>
            <option value="check">Check</option>
            <option value="credit_card">Credit Card</option>
            <option value="mobile_money">Mobile Money</option>
          </select>
          {errors.paymentMethod && <p className="text-red-500 text-sm mt-1">{errors.paymentMethod.message}</p>}
        </div>
      </div>

      {/* Reference Number */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Reference Number</label>
        <input
          type="text"
          {...register('referenceNumber')}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          placeholder="e.g., Invoice #, Receipt #"
        />
        {errors.referenceNumber && <p className="text-red-500 text-sm mt-1">{errors.referenceNumber.message}</p>}
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Notes</label>
        <textarea
          {...register('notes')}
          rows={3}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          placeholder="Additional notes or comments..."
        />
        {errors.notes && <p className="text-red-500 text-sm mt-1">{errors.notes.message}</p>}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-3 pt-4 border-t">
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
          {isSubmitting ? 'Recording...' : 'Record Overhead'}
        </button>
      </div>
    </form>
  );
};

export default OverheadForm;
