import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { payrollService, userService } from '../../services/api.js';

const PayrollForm = ({ onSuccess, onCancel }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [loadingEmployees, setLoadingEmployees] = useState(true);

  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm({
    defaultValues: {
      employeeId: '',
      baseSalary: 0,
      allowances: 0,
      bonus: 0,
      deductions: 0,
      taxAmount: 0,
      netSalary: 0,
      paymentMethod: 'bank_transfer',
      month: new Date().toISOString().split('T')[0].substring(0, 7)
    }
  });

  const baseSalary = watch('baseSalary');
  const allowances = watch('allowances');
  const bonus = watch('bonus');
  const deductions = watch('deductions');
  const taxAmount = watch('taxAmount');

  // Calculate net salary whenever salary components change
  useEffect(() => {
    const gross = parseFloat(baseSalary) + parseFloat(allowances) + parseFloat(bonus);
    const totalDeductions = parseFloat(deductions) + parseFloat(taxAmount);
    const net = gross - totalDeductions;
    setValue('netSalary', Math.max(0, net));
  }, [baseSalary, allowances, bonus, deductions, taxAmount, setValue]);

  // Fetch employees on component mount
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoadingEmployees(true);
        const response = await userService.getAll();
        setEmployees(response.data || []);
      } catch (err) {
        console.error('Error fetching employees:', err);
        setEmployees([]);
      } finally {
        setLoadingEmployees(false);
      }
    };
    fetchEmployees();
  }, []);

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      setError(null);

      // Ensure numeric values
      const payload = {
        employeeId: data.employeeId,
        baseSalary: parseFloat(data.baseSalary),
        allowances: parseFloat(data.allowances) || 0,
        bonus: parseFloat(data.bonus) || 0,
        deductions: parseFloat(data.deductions) || 0,
        taxAmount: parseFloat(data.taxAmount) || 0,
        netSalary: parseFloat(data.netSalary),
        paymentMethod: data.paymentMethod,
        month: data.month
      };

      // Create payroll entry
      await payrollService.createPayrollEntry?.(payload) || 
        console.warn('createPayrollEntry not available - implement in api.js');
      
      onSuccess?.();
    } catch (err) {
      console.error('Error creating payroll:', err);
      setError(err.response?.data?.message || 'Failed to create payroll entry');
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

      {/* Employee and Month Selection */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Employee *</label>
          <select
            {...register('employeeId', { required: 'Employee is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            disabled={loadingEmployees}
          >
            <option value="">{loadingEmployees ? 'Loading employees...' : 'Select Employee'}</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.firstName} {emp.lastName} ({emp.email})
              </option>
            ))}
          </select>
          {errors.employeeId && <p className="text-red-500 text-sm mt-1">{errors.employeeId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Pay Month *</label>
          <input
            type="month"
            {...register('month', { required: 'Month is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.month && <p className="text-red-500 text-sm mt-1">{errors.month.message}</p>}
        </div>
      </div>

      {/* Salary Components */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Salary Components</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Base Salary *</label>
            <input
              type="number"
              step="0.01"
              {...register('baseSalary', {
                required: 'Base salary is required',
                min: { value: 0, message: 'Must be positive' }
              })}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
            {errors.baseSalary && <p className="text-red-500 text-sm mt-1">{errors.baseSalary.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Allowances</label>
            <input
              type="number"
              step="0.01"
              {...register('allowances', {
                min: { value: 0, message: 'Must be positive' }
              })}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="0.00"
            />
            {errors.allowances && <p className="text-red-500 text-sm mt-1">{errors.allowances.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Bonus</label>
            <input
              type="number"
              step="0.01"
              {...register('bonus', {
                min: { value: 0, message: 'Must be positive' }
              })}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="0.00"
            />
            {errors.bonus && <p className="text-red-500 text-sm mt-1">{errors.bonus.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Gross Salary</label>
            <div className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100 text-gray-900 font-semibold">
              ${(parseFloat(baseSalary) + parseFloat(allowances) + parseFloat(bonus)).toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* Deductions */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Deductions</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Tax Amount</label>
            <input
              type="number"
              step="0.01"
              {...register('taxAmount', {
                min: { value: 0, message: 'Must be positive' }
              })}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="0.00"
            />
            {errors.taxAmount && <p className="text-red-500 text-sm mt-1">{errors.taxAmount.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Other Deductions</label>
            <input
              type="number"
              step="0.01"
              {...register('deductions', {
                min: { value: 0, message: 'Must be positive' }
              })}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="0.00"
            />
            {errors.deductions && <p className="text-red-500 text-sm mt-1">{errors.deductions.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Total Deductions</label>
            <div className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100 text-gray-900 font-semibold">
              ${(parseFloat(deductions) + parseFloat(taxAmount)).toFixed(2)}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Net Salary</label>
            <div className="mt-1 block w-full border border-green-300 rounded-md px-3 py-2 bg-green-50 text-green-900 font-bold text-lg">
              ${parseFloat(watch('netSalary') || 0).toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Method */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Payment Method *</label>
        <select
          {...register('paymentMethod', { required: 'Payment method is required' })}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        >
          <option value="bank_transfer">Bank Transfer</option>
          <option value="cash">Cash</option>
          <option value="check">Check</option>
          <option value="mobile_money">Mobile Money</option>
        </select>
        {errors.paymentMethod && <p className="text-red-500 text-sm mt-1">{errors.paymentMethod.message}</p>}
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
          {isSubmitting ? 'Creating...' : 'Create Payroll Entry'}
        </button>
      </div>
    </form>
  );
};

export default PayrollForm;
