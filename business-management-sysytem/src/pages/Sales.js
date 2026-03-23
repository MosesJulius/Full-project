// src/pages/Sales.jsx
import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable.js';
import { format } from 'date-fns';
import { saleService } from '../services/api.js';

const Sales = () => {
  const [dateRange, setDateRange] = useState({
    startDate: format(new Date().setDate(1), 'yyyy-MM-dd'),
    endDate: format(new Date(), 'yyyy-MM-dd')
  });

  const [sales, setSales] = useState({ data: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch sales on component mount or when date range changes
  useEffect(() => {
    fetchSales();
  }, [dateRange]);

  const fetchSales = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await saleService.getByDateRange(dateRange.startDate, dateRange.endDate);
      setSales({ data: response.data });
    } catch (err) {
      setError('Failed to load sales');
      console.error('Fetch sales error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const columns = [
    { key: 'saleNumber', header: 'Sale Number' },
    { 
      key: 'saleDate', 
      header: 'Date',
      render: (sale) => format(new Date(sale.saleDate), 'MMM dd, yyyy HH:mm')
    },
    { 
      key: 'customerName', 
      header: 'Customer',
      render: (sale) => sale.customerName || 'Walk-in'
    },
    { 
      key: 'totalAmount', 
      header: 'Total Amount',
      render: (sale) => `$${sale.totalAmount?.toFixed(2)}`
    },
    { 
      key: 'paymentStatus', 
      header: 'Payment Status',
      render: (sale) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          sale.paymentStatus === 'paid' 
            ? 'bg-green-100 text-green-800'
            : sale.paymentStatus === 'partial'
            ? 'bg-yellow-100 text-yellow-800'
            : 'bg-red-100 text-red-800'
        }`}>
          {sale.paymentStatus}
        </span>
      )
    },
    { 
      key: 'status', 
      header: 'Status',
      render: (sale) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          sale.status === 'completed' 
            ? 'bg-green-100 text-green-800'
            : sale.status === 'cancelled'
            ? 'bg-red-100 text-red-800'
            : 'bg-gray-100 text-gray-800'
        }`}>
          {sale.status}
        </span>
      )
    }
  ];

  const handleCancel = (sale) => {
    if (window.confirm(`Are you sure you want to cancel sale ${sale.saleNumber}?`)) {
      saleService.cancel(sale.id)
        .then(() => {
          setSales(prev => ({ data: prev.data.map(s => s.id === sale.id ? { ...s, status: 'cancelled' } : s) }));
        })
        .catch(err => {
          console.error('Cancel sale error:', err);
          setError('Failed to cancel sale');
        });
    }
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 p-4 rounded-md border border-red-200">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Sales</h1>
          <p className="mt-1 text-sm text-gray-600">
            View and manage sales transactions
          </p>
        </div>
      </div>

      {/* Date Filter */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex space-x-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Start Date</label>
            <input
              type="date"
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              value={dateRange.startDate}
              onChange={(e) => setDateRange(prev => ({ ...prev, startDate: e.target.value }))}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">End Date</label>
            <input
              type="date"
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              value={dateRange.endDate}
              onChange={(e) => setDateRange(prev => ({ ...prev, endDate: e.target.value }))}
            />
          </div>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={sales?.data || []}
        isLoading={isLoading}
        onDelete={(sale) => sale.status !== 'cancelled' && handleCancel(sale)}
        actions={false}
      />
    </div>
  );
}
export default Sales;