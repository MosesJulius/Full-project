import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable.js';
import { inventoryService } from '../services/api.js';
import { format } from 'date-fns';

const Inventory = () => {
  const [stockMovements, setStockMovements] = useState({ data: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState('all'); // all, product, warehouse, date-range
  const [selectedProductId, setSelectedProductId] = useState('');
  const [selectedWarehouseId, setSelectedWarehouseId] = useState('');
  const [dateRange, setDateRange] = useState({
    startDate: format(new Date().setDate(1), 'yyyy-MM-dd'),
    endDate: format(new Date(), 'yyyy-MM-dd')
  });

  useEffect(() => {
    fetchStockMovements();
  }, [filterType, selectedProductId, selectedWarehouseId, dateRange]);

  const fetchStockMovements = async () => {
    try {
      setIsLoading(true);
      setError(null);
      let response;

      if (filterType === 'product' && selectedProductId) {
        response = await inventoryService.getStockMovements(selectedProductId);
      } else if (filterType === 'warehouse' && selectedWarehouseId) {
        response = await inventoryService.getStockMovementsByWarehouse(selectedWarehouseId);
      } else if (filterType === 'date-range') {
        response = await inventoryService.getStockMovementsByDateRange(dateRange.startDate, dateRange.endDate);
      } else {
        response = await inventoryService.getStockSummary();
      }

      setStockMovements({ data: response.data || [] });
    } catch (err) {
      setError('Failed to load inventory data');
      console.error('Error fetching inventory:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const columns = [
    { key: 'movementId', header: 'Movement ID' },
    { key: 'productName', header: 'Product' },
    { key: 'productSku', header: 'SKU' },
    { 
      key: 'movementDate', 
      header: 'Date',
      render: (movement) => format(new Date(movement.movementDate), 'MMM dd, yyyy HH:mm')
    },
    { 
      key: 'quantity', 
      header: 'Quantity',
      render: (movement) => (
        <span className={movement.quantity > 0 ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
          {movement.quantity > 0 ? '+' : ''}{movement.quantity}
        </span>
      )
    },
    { key: 'warehouseName', header: 'Warehouse' },
    { key: 'movementType', header: 'Type' },
    { key: 'notes', header: 'Notes' }
  ];

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Inventory Management</h1>
        <p className="mt-1 text-sm text-gray-600">
          Track stock movements and inventory levels
        </p>
      </div>

      {/* Filter Controls */}
      <div className="bg-white p-4 rounded-lg shadow space-y-4">
        <div className="flex items-center space-x-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter By</label>
            <select
              value={filterType}
              onChange={(e) => {
                setFilterType(e.target.value);
                setSelectedProductId('');
                setSelectedWarehouseId('');
              }}
              className="border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="all">All Movements</option>
              <option value="product">By Product</option>
              <option value="warehouse">By Warehouse</option>
              <option value="date-range">By Date Range</option>
            </select>
          </div>

          {filterType === 'product' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product</label>
              <input
                type="text"
                placeholder="Enter product ID"
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
          )}

          {filterType === 'warehouse' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Warehouse</label>
              <input
                type="text"
                placeholder="Enter warehouse ID"
                value={selectedWarehouseId}
                onChange={(e) => setSelectedWarehouseId(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
          )}

          {filterType === 'date-range' && (
            <div className="flex space-x-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <input
                  type="date"
                  value={dateRange.startDate}
                  onChange={(e) => setDateRange(prev => ({ ...prev, startDate: e.target.value }))}
                  className="border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                <input
                  type="date"
                  value={dateRange.endDate}
                  onChange={(e) => setDateRange(prev => ({ ...prev, endDate: e.target.value }))}
                  className="border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Stock Movements Table */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Stock Movements
          </h3>
          <DataTable
            columns={columns}
            data={stockMovements.data}
            isLoading={isLoading}
            actions={false}
          />
        </div>
      </div>
    </div>
  );
};

export default Inventory;
