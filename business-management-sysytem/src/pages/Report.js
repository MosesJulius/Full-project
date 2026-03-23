import React, { useState, useEffect } from 'react';
import { reportService } from '../services/api.js';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const Report = () => {
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0]
  });

  // Real data fetched from reportService
  const [profitLoss, setProfitLoss] = useState({ data: {} });
  const [salesData, setSalesData] = useState([]);
  const [inventoryData, setInventoryData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchReportData();
  }, [dateRange]);

  const fetchReportData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const pl = await reportService.getProfitLoss(dateRange.startDate, dateRange.endDate);
      // sales and inventory endpoints might not exist; keep them optional
      setProfitLoss({ data: pl.data });
      // If there are endpoints for sales and inventory charts, fetch them here
    } catch (err) {
      console.error('Error fetching reports', err);
      setError('Failed to load report data');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Reports & Analytics</h1>
        <p className="mt-1 text-sm text-gray-600">
          Business intelligence and financial reports
        </p>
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

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Total Revenue</h3>
          <p className="text-3xl font-bold text-green-600">
            ${profitLoss?.data?.totalRevenue?.toLocaleString() || '0'}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Gross Profit</h3>
          <p className="text-3xl font-bold text-blue-600">
            ${profitLoss?.data?.grossProfit?.toLocaleString() || '0'}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Net Profit</h3>
          <p className="text-3xl font-bold text-purple-600">
            ${profitLoss?.data?.netProfit?.toLocaleString() || '0'}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales vs Expenses */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Sales vs Expenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#4f46e5" />
              <Line type="monotone" dataKey="expenses" stroke="#ef4444" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Inventory Distribution */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Inventory Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={inventoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Reports */}
      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Profit & Loss Statement</h3>
          <div className="space-y-2">
            <div className="flex justify-between py-2 border-b">
              <span>Total Revenue</span>
              <span className="font-medium">${profitLoss?.data?.totalRevenue?.toFixed(2) || '0.00'}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span>Cost of Goods Sold</span>
              <span className="font-medium text-red-600">-${profitLoss?.data?.costOfGoodsSold?.toFixed(2) || '0.00'}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="font-medium">Gross Profit</span>
              <span className="font-medium text-green-600">${profitLoss?.data?.grossProfit?.toFixed(2) || '0.00'}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span>Operating Expenses</span>
              <span className="font-medium text-red-600">-${profitLoss?.data?.operatingExpenses?.toFixed(2) || '0.00'}</span>
            </div>
            <div className="flex justify-between py-2 font-bold text-lg">
              <span>Net Profit</span>
              <span className="text-green-600">${profitLoss?.data?.netProfit?.toFixed(2) || '0.00'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Report;