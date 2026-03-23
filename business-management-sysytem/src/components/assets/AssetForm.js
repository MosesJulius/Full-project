import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { assetService } from '../../services/api.js';

export default function AssetForm({ onSuccess, onCancel, onCreated }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      depreciationMethod: 'straight_line',
      salvageValue: 0,
    }
  });
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      const payload = {
        ...data,
        purchaseCost: Number(data.purchaseCost),
        salvageValue: Number(data.salvageValue ?? 0),
        usefulLifeYears: Number(data.usefulLifeYears),
      };
      await assetService.create(payload);

      onSuccess?.();
      onCreated?.();
      reset();
      alert('Asset created successfully!');
    } catch (error) {
      console.error('Error creating asset:', error);
      alert('Failed to create asset. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Asset Name *</label>
        <input
          type="text"
          {...register('name', { required: 'Name is required' })}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Category *</label>
          <select
            {...register('category', { required: 'Category is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="">Select Category</option>
            <option value="Computers">Computers</option>
            <option value="Furniture">Furniture</option>
            <option value="Vehicles">Vehicles</option>
            <option value="Equipment">Equipment</option>
          </select>
          {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Purchase Date *</label>
          <input
            type="date"
            {...register('purchaseDate', { required: 'Purchase date is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.purchaseDate && <p className="text-red-500 text-sm mt-1">{errors.purchaseDate.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Purchase Cost *</label>
          <input
            type="number"
            step="0.01"
            {...register('purchaseCost', { 
              required: 'Purchase cost is required',
              min: { value: 0, message: 'Must be positive' },
              valueAsNumber: true
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.purchaseCost && <p className="text-red-500 text-sm mt-1">{errors.purchaseCost.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Salvage Value</label>
          <input
            type="number"
            step="0.01"
            {...register('salvageValue', {
              min: { value: 0, message: 'Must be positive' },
              valueAsNumber: true
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Useful Life (Years) *</label>
          <input
            type="number"
            {...register('usefulLifeYears', { 
              required: 'Useful life is required',
              min: { value: 1, message: 'Must be at least 1 year' },
              valueAsNumber: true
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.usefulLifeYears && <p className="text-red-500 text-sm mt-1">{errors.usefulLifeYears.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Depreciation Method</label>
        <select
          {...register('depreciationMethod')}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        >
          <option value="straight_line">Straight Line</option>
          <option value="reducing_balance">Reducing Balance</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Location</label>
        <input
          type="text"
          {...register('location')}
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
          disabled={isLoading}
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50"
        >
          {isLoading ? 'Creating...' : 'Create Asset'}
        </button>
      </div>
    </form>
  );
}
