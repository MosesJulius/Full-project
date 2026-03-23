// src/pages/POS.jsx
import React, { useState, useEffect } from 'react';
import { Search, Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import { productService, saleService } from '../services/api.js';

const POS = () => {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [customer, setCustomer] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [isProcessing, setIsProcessing] = useState(false);
  const [products, setProducts] = useState({ data: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await productService.getAll();
      setProducts({ data: res.data });
    } catch (err) {
      console.error('Error fetching products', err);
      setError('Failed to load products');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateSale = () => {
    handleCheckout();
  };

  const addToCart = (product) => {
    setCart(currentCart => {
      const existingItem = currentCart.find(item => item.productId === product.id);
      
      if (existingItem) {
        return currentCart.map(item =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      
      return [...currentCart, {
        productId: product.id,
        productName: product.name,
        sku: product.sku,
        unitPrice: product.sellingPrice,
        quantity: 1,
        discountPercentage: 0,
        taxPercentage: 18
      }];
    });
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity === 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item =>
        item.productId === productId ? { ...item, quantity } : item
      ));
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.productId !== productId));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const itemTotal = item.quantity * item.unitPrice;
      const discount = itemTotal * (item.discountPercentage / 100);
      const afterDiscount = itemTotal - discount;
      const tax = afterDiscount * (item.taxPercentage / 100);
      return total + afterDiscount + tax;
    }, 0);
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert('Cart is empty');
      return;
    }

    try {
      setIsProcessing(true);
      setError(null);
      const saleData = {
        customerId: customer || null,
        paymentMethod,
        items: cart
      };
      await saleService.create(saleData);
      setCart([]);
      setCustomer('');
      alert('Sale completed successfully!');
    } catch (err) {
      console.error('Error creating sale', err);
      setError('Failed to create sale');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="h-full flex">
      {/* Product Search and Selection */}
      <div className="flex-1 p-6 border-r border-gray-200">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search products by name or SKU..."
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products?.data?.filter(p => !searchTerm || p.name?.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku?.toLowerCase().includes(searchTerm.toLowerCase())).map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-200 rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => addToCart(product)}
            >
              <h3 className="font-medium text-gray-900 truncate">{product.name}</h3>
              <p className="text-sm text-gray-500">{product.sku}</p>
              <p className="text-lg font-semibold text-indigo-600 mt-2">
                ${product.sellingPrice}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Stock: {product.currentStock}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Cart */}
      <div className="w-96 bg-gray-50 p-6 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Current Sale</h2>
          <ShoppingCart className="h-6 w-6 text-gray-400" />
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto space-y-3">
          {cart.map((item) => (
            <div key={item.productId} className="bg-white rounded-lg p-3 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{item.productName}</h4>
                  <p className="text-sm text-gray-500">${item.unitPrice} × {item.quantity}</p>
                </div>
                <button
                  onClick={() => removeFromCart(item.productId)}
                  className="text-red-400 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    className="p-1 rounded-full bg-gray-200 hover:bg-gray-300"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    className="p-1 rounded-full bg-gray-200 hover:bg-gray-300"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <span className="font-semibold">
                  ${(item.quantity * item.unitPrice).toFixed(2)}
                </span>
              </div>
            </div>
          ))}
          
          {cart.length === 0 && (
            <div className="text-center text-gray-500 py-8">
              <ShoppingCart className="mx-auto h-12 w-12 text-gray-300 mb-3" />
              <p>Cart is empty</p>
              <p className="text-sm">Search and add products to start a sale</p>
            </div>
          )}
        </div>

        {/* Checkout Section */}
        {cart.length > 0 && (
          <div className="border-t border-gray-200 pt-4 mt-4">
            <div className="space-y-3 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Customer
                </label>
                <input
                  type="text"
                  placeholder="Walk-in customer"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  value={customer}
                  onChange={(e) => setCustomer(e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Method
                </label>
                <select
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="cash">Cash</option>
                  <option value="credit_card">Credit Card</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="mobile_money">Mobile Money</option>
                </select>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold border-t border-gray-200 pt-2">
                <span>Total:</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCreateSale}
              disabled={isProcessing}
              className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md font-medium hover:bg-indigo-700 disabled:opacity-50"
            >
              {isProcessing ? 'Processing...' : 'Complete Sale'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
export default POS;