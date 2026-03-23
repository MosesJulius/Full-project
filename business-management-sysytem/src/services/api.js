// src/services/api.js
import axios from 'axios';

// Use environment variable for API URL, fallback to localhost
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  config.headers['Content-Type'] = 'application/json';
  console.log('📤 API Request:', config.method.toUpperCase(), config.url, { data: config.data });
  return config;
}, (error) => {
  console.error('❌ Request error:', error);
  return Promise.reject(error);
});

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    console.log('📥 API Response:', response.config.url, response.status, response.data);
    return response;
  },
  (error) => {
    console.error('❌ API Error:', {
      url: error.config?.url,
      status: error.response?.status,
      message: error.message,
      data: error.response?.data,
    });
    
    // Handle 401 Unauthorized
    if (error.response?.status === 401) {
      console.warn('⚠️ Unauthorized - clearing auth and redirecting to login');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    // Handle 403 Forbidden
    if (error.response?.status === 403) {
      console.error('⚠️ Access forbidden:', error.response.data);
    }
    
    // Handle 500 Server Error
    if (error.response?.status === 500) {
      console.error('⚠️ Server error:', error.response.data);
    }
    
    return Promise.reject(error);
  }
);

// Auth services
export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  changePassword: (data) => api.post('/auth/change-password', data),
  logout: () => api.post('/auth/logout'),
  forgotPassword: (email) => api.post('/auth/forgot', { email }),
  resetPassword: (token, newPassword) => api.post('/auth/reset', { token, newPassword }),
};

// User services
export const userService = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => axios.post(`${API_BASE_URL}/users/register`, data),
  update: (id, data) => api.put(`/users/${id}`, data),
  deactivate: (id) => api.delete(`/users/${id}`),
};

// Product services
export const productService = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
  getBySku: (sku) => api.get(`/products/sku/${sku}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
  search: (query) => api.get(`/products/search?q=${query}`),
  getLowStock: () => api.get('/products/low-stock'),
  getInventoryValue: () => api.get('/products/inventory-value'),
};

// Sales services
export const saleService = {
  getAll: () => api.get('/sales'),
  getById: (id) => api.get(`/sales/${id}`),
  getByNumber: (number) => api.get(`/sales/number/${number}`),
  create: (data) => api.post('/sales', data),
  updateStatus: (id, status) => api.put(`/sales/${id}/status?status=${status}`),
  processPayment: (id, amount, method) => api.post(`/sales/${id}/payment?amount=${amount}&paymentMethod=${method}`),
  cancel: (id) => api.post(`/sales/${id}/cancel`),
  getByDateRange: (startDate, endDate) => api.get(`/sales/date-range?startDate=${startDate}&endDate=${endDate}`),
  getSummary: (startDate, endDate) => api.get(`/sales/summary?startDate=${startDate}&endDate=${endDate}`),
};

// Inventory services
export const inventoryService = {
  getStockSummary: () => api.get('/inventory/stock-summary'),
  getLowStockAlerts: () => api.get('/inventory/low-stock-alerts'),
  getStockMovements: (productId) => api.get(`/inventory/movements/product/${productId}`),
  getStockMovementsByWarehouse: (warehouseId) => api.get(`/inventory/movements/warehouse/${warehouseId}`),
  getStockMovementsByDateRange: (startDate, endDate) => api.get(`/inventory/movements/date-range?startDate=${startDate}&endDate=${endDate}`),
  createStockAdjustment: (data) => api.post('/inventory/adjustments', data),
  approveStockAdjustment: (adjustmentId) => api.post(`/inventory/adjustments/${adjustmentId}/approve`),
};

// Purchase services
export const purchaseService = {
  createOrder: (data) => api.post('/purchases/orders', data),
  receiveGoods: (id, data) => api.post(`/purchases/orders/${id}/receive`, data),
  getAll: () => api.get('/purchases/orders'),
  getById: (id) => api.get(`/purchases/orders/${id}`),
  updateStatus: (id, status) => api.put(`/purchases/orders/${id}/status?status=${status}`),
  getSuppliers: () => api.get('/suppliers'),
};

// Expense services
// src/services/api.js
export const expenseService = {
  create: async (data) => {
    const token = localStorage.getItem('token');

    if (!token) {
      console.error('⚠️ No auth token found. User may not be logged in.');
      throw new Error('No auth token found. Please log in.');
    }

    try {
      const response = await api.post('/expenses/adding', data, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      return response;
    } catch (error) {
      if (error.response?.status === 403) {
        console.error('⚠️ Access forbidden: You do not have permission to create expenses.');
      } else if (error.response?.status === 401) {
        console.error('⚠️ Unauthorized: Invalid or expired token. Redirecting to login.');
        localStorage.removeItem('token');
        window.location.href = '/login';
      } else {
        console.error('❌ Expense creation failed:', error.response?.data || error.message);
      }
      throw error; // propagate so frontend can show the error
    }
  },
};


// Payroll services
export const payrollService = {
  process: (periodId) => api.post(`/payroll/periods/${periodId}/process`),
  approve: (periodId) => api.post(`/payroll/periods/${periodId}/approve`),
  getPeriod: (periodId) => api.get(`/payroll/periods/${periodId}`),
  getAllPeriods: () => api.get('/payroll/periods'),
  createPeriod: (data) => api.post('/payroll/periods', data),
  createPayrollEntry: (data) => api.post('/payroll/entries', data),
  getPayrollEntries: () => api.get('/payroll/entries'),
  getPayrollEntryById: (id) => api.get(`/payroll/entries/${id}`),
};

// Report services
export const reportService = {
  getProfitLoss: (startDate, endDate) => api.get(`/reports/profit-loss?startDate=${startDate}&endDate=${endDate}`),
  getBalanceSheet: (date) => api.get(`/reports/balance-sheet?date=${date}`),
  getCashFlow: (startDate, endDate) => api.get(`/reports/cash-flow?startDate=${startDate}&endDate=${endDate}`),
};

// Asset services
export const assetService = {
  create: (data) => api.post('/assets', data),
  getAll: () => api.get('/assets'),
  getById: (assetId) => api.get(`/assets/${assetId}`),
  update: (assetId, data) => api.put(`/assets/${assetId}`, data),
  delete: (assetId) => api.delete(`/assets/${assetId}`),
  getDepreciation: (assetId) => api.get(`/assets/${assetId}/depreciation`),
  getDepreciationSchedule: (assetId) => api.get(`/assets/${assetId}/depreciation-schedule`),
};

// Bank services
export const bankService = {
  startReconciliation: (data) => api.post('/bank-reconciliation/start', data),
  reconcileTransaction: (reconciliationId, transactionId, isReconciled) => 
    api.post(`/bank-reconciliation/${reconciliationId}/reconcile?transactionId=${transactionId}&isReconciled=${isReconciled}`),
  completeReconciliation: (reconciliationId) => api.post(`/bank-reconciliation/${reconciliationId}/complete`),
  getReconciliations: () => api.get('/bank-reconciliation'),
  getReconciliationById: (reconciliationId) => api.get(`/bank-reconciliation/${reconciliationId}`),
};

export default api;