import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable.js';
import ProductForm from '../components/inventory/ProductForm.js';
import Modal from '../components/common/Modal.js';
import { productService } from '../services/api.js';

function Products() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [products, setProducts] = useState({ data: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products on component mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await productService.getAll();
      setProducts({ data: response.data });
    } catch (err) {
      setError('Failed to load products');
      console.error('Fetch products error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const columns = [
    { key: 'sku', header: 'SKU' },
    { key: 'name', header: 'Name' },
    {
      key: 'categoryName',
      header: 'Category',
      render: (product) => product.categoryName || '-',
    },
    {
      key: 'costPrice',
      header: 'Cost Price',
      render: (product) => `$${product.costPrice}`,
    },
    {
      key: 'sellingPrice',
      header: 'Selling Price',
      render: (product) => `$${product.sellingPrice}`,
    },
    {
      key: 'currentStock',
      header: 'Stock',
      render: (product) =>
        React.createElement(
          'span',
          {
            className:
              product.currentStock <= product.minStockLevel
                ? 'text-red-600 font-medium'
                : '',
          },
          product.currentStock
        ),
    },
    {
      key: 'isActive',
      header: 'Status',
      render: (product) =>
        React.createElement(
          'span',
          {
            className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              product.isActive
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`,
          },
          product.isActive ? 'Active' : 'Inactive'
        ),
    },
  ];

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleDelete = (product) => {
    if (window.confirm(`Are you sure you want to delete ${product.name}?`)) {
      productService.delete(product.id)
        .then(() => {
          setProducts(prev => ({ data: prev.data.filter(p => p.id !== product.id) }));
          if (editingProduct?.id === product.id) {
            setEditingProduct(null);
            setIsFormOpen(false);
          }
        })
        .catch(err => {
          console.error('Delete product error:', err);
          setError('Failed to delete product');
        });
    }
  };

  const handleFormSuccess = () => {
    // Refresh products list from backend
    fetchProducts();
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  // ✅ React.createElement version (no JSX)
  return React.createElement(
    'div',
    { className: 'space-y-6' },
    // Error notification
    error && React.createElement(
      'div',
      { className: 'bg-red-50 p-4 rounded-md border border-red-200' },
      React.createElement(
        'p',
        { className: 'text-sm text-red-800' },
        error
      )
    ),
    // Header Section
    React.createElement(
      'div',
      { className: 'flex justify-between items-center' },
      React.createElement(
        'div',
        null,
        React.createElement(
          'h1',
          { className: 'text-2xl font-semibold text-gray-900' },
          'Products'
        ),
        React.createElement(
          'p',
          { className: 'mt-1 text-sm text-gray-600' },
          'Manage your product inventory'
        )
      ),
      React.createElement(
        'button',
        {
          onClick: () => setIsFormOpen(true),
          className:
            'bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700',
        },
        'Add Product'
      )
    ),

    // Data Table
    React.createElement(DataTable, {
      columns,
      data: products?.data || [],
      isLoading,
      onEdit: handleEdit,
      onDelete: handleDelete,
    }),

    // Modal and Product Form
    React.createElement(
      Modal,
      {
        isOpen: isFormOpen,
        onClose: () => {
          setIsFormOpen(false);
          setEditingProduct(null);
        },
        title: editingProduct ? 'Edit Product' : 'Add Product',
      },
      React.createElement(ProductForm, {
        product: editingProduct,
        onSuccess: handleFormSuccess,
        onCancel: () => {
          setIsFormOpen(false);
          setEditingProduct(null);
        },
      })
    )
  );
}

export default Products;
