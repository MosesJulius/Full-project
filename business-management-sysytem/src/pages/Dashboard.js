import React, { useEffect, useState } from 'react';
import { 
  ShoppingCart, 
  Package, 
  DollarSign, 
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { saleService, productService, inventoryService } from '../services/api.js';
import { format } from 'date-fns';

const StatCard = ({ title, value, icon: Icon, color = 'blue', subtitle }) => (
  <div className="bg-white overflow-hidden shadow rounded-lg">
    <div className="p-5">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <Icon className={`h-6 w-6 text-${color}-400`} />
        </div>
        <div className="ml-5 w-0 flex-1">
          <dl>
            <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
            <dd>
              <div className="text-lg font-medium text-gray-900">{value}</div>
              {subtitle && <div className="text-sm text-gray-500">{subtitle}</div>}
            </dd>
          </dl>
        </div>
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const [salesSummary, setSalesSummary] = useState(null);
  const [inventoryValue, setInventoryValue] = useState(null);
  const [lowStockAlerts, setLowStockAlerts] = useState({ data: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Get sales summary for current month
      const today = new Date();
      const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
      const startDate = format(firstDay, 'yyyy-MM-dd');
      const endDate = format(today, 'yyyy-MM-dd');

      const [salesRes, inventoryRes, lowStockRes] = await Promise.all([
        saleService.getSummary(startDate, endDate).catch(err => ({ data: null })),
        productService.getInventoryValue().catch(err => ({ data: null })),
        inventoryService.getLowStockAlerts().catch(err => ({ data: [] }))
      ]);

      setSalesSummary(salesRes);
      setInventoryValue(inventoryRes);
      setLowStockAlerts(lowStockRes);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
      setError('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 p-4 rounded-md border border-red-200">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-600">
          Overview of your business performance
        </p>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Monthly Sales"
            value={`$${salesSummary?.data?.totalAmount?.toLocaleString('en-US', { maximumFractionDigits: 0 }) || '0'}`}
            subtitle={`${salesSummary?.data?.totalSales || 0} transactions`}
            icon={ShoppingCart}
            color="green"
          />
          <StatCard
            title="Inventory Value"
            value={`$${inventoryValue?.data?.totalValue?.toLocaleString('en-US', { maximumFractionDigits: 0 }) || '0'}`}
            icon={Package}
            color="blue"
          />
          <StatCard
            title="Low Stock Items"
            value={lowStockAlerts?.data?.length || 0}
            icon={AlertTriangle}
            color="red"
          />
          <StatCard
            title="Average Sale"
            value={`$${(salesSummary?.data?.totalAmount / (salesSummary?.data?.totalSales || 1) || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })}`}
            icon={TrendingUp}
            color="purple"
          />
        </div>
      )}
    </div>
  );
};

export default Dashboard;
