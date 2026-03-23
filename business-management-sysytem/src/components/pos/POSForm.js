import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { saleService, productService } from '../../services/api.js';

const POSForm = ({ onSuccess, onCancel }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);

  const { register, handleSubmit, formState: { errors }, reset, watch, setValue } = useForm({
    defaultValues: {
      saleDate: new Date().toISOString().split('T')[0],
      paymentMethod: 'cash',
      customerName: '',
      customerPhone: '',
      notes: ''
    }
  });

  // Fetch products on component mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoadingProducts(true);
        const response = await productService.getAll();
        setProducts(response.data || []);
      } catch (err) {
        console.error('Error fetching products:', err);
        setProducts([]);
      } finally {
        setLoadingProducts(false);
      }
    };
    fetchProducts();
  }, []);

  // Calculate totals
  const calculateTotals = () => {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.sellingPrice * item.quantity), 0);
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;
    return { subtotal, tax, total };
  };

  const { subtotal, tax, total } = calculateTotals();

  const addToCart = () => {
    if (!selectedProduct || quantity < 1) {
      setError('Please select a product and quantity');
      return;
    }

    const product = products.find(p => p.id === selectedProduct);
    if (!product) {
      setError('Product not found');
      return;
    }

    // Check if product already in cart
    const existingItem = cartItems.find(item => item.id === selectedProduct);
    if (existingItem) {
      // Update quantity
      setCartItems(cartItems.map(item =>
        item.id === selectedProduct
          ? { ...item, quantity: item.quantity + parseInt(quantity) }
          : item
      ));
    } else {
      // Add new item
      setCartItems([...cartItems, {
        id: product.id,
        sku: product.sku,
        name: product.name,
        sellingPrice: product.sellingPrice,
        quantity: parseInt(quantity)
      }]);
    }

    // Reset inputs
    setSelectedProduct('');
    setQuantity(1);
    setError(null);
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const onSubmit = async (data) => {
    try {
      if (cartItems.length === 0) {
        setError('Cart is empty. Please add items to cart.');
        return;
      }

      setIsSubmitting(true);
      setError(null);

      const payload = {
        saleDate: data.saleDate,
        customerName: data.customerName || 'Walk-in Customer',
        customerPhone: data.customerPhone,
        items: cartItems.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          unitPrice: item.sellingPrice
        })),
        subtotal: subtotal,
        taxAmount: tax,
        totalAmount: total,
        paymentMethod: data.paymentMethod,
        notes: data.notes,
        status: 'completed'
      };

      await saleService.create(payload);
      
      // Reset form and cart
      setCartItems([]);
      reset();
      setSelectedProduct('');
      setQuantity(1);
      
      onSuccess?.();
    } catch (err) {
      console.error('Error creating sale:', err);
      setError(err.response?.data?.message || 'Failed to record sale');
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

      <div className="grid grid-cols-3 gap-6">
        {/* Left: Product Selection */}
        <div className="col-span-2 space-y-4">
          <div className="bg-gray-50 border border-gray-300 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Items to Cart</h3>

            {/* Product and Quantity Input */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700">Product</label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  disabled={loadingProducts}
                >
                  <option value="">{loadingProducts ? 'Loading...' : 'Select Product'}</option>
                  {products.map((prod) => (
                    <option key={prod.id} value={prod.id}>
                      {prod.name} (SKU: {prod.sku}) - ${prod.sellingPrice.toFixed(2)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Qty</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={addToCart}
              className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium"
            >
              Add to Cart
            </button>
          </div>

          {/* Cart Items */}
          <div className="bg-white border border-gray-300 rounded-lg overflow-hidden">
            <div className="bg-gray-100 px-4 py-3 border-b">
              <h3 className="text-lg font-semibold text-gray-900">Shopping Cart</h3>
            </div>

            {cartItems.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                Cart is empty. Add items to proceed.
              </div>
            ) : (
              <div className="divide-y">
                {cartItems.map((item) => (
                  <div key={item.id} className="p-4 flex justify-between items-center hover:bg-gray-50">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-600">SKU: {item.sku}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                        className="w-12 border border-gray-300 rounded-md px-2 py-1 text-center"
                      />
                      <div className="text-right min-w-[100px]">
                        <p className="font-semibold text-gray-900">
                          ${(item.sellingPrice * item.quantity).toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-600">
                          @ ${item.sellingPrice.toFixed(2)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-600 hover:text-red-900 font-medium text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Totals and Customer Info */}
        <div className="space-y-4">
          {/* Totals Summary */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-indigo-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-700">Subtotal:</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Tax (10%):</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-2 border-indigo-200">
                <div className="flex justify-between text-lg font-bold text-indigo-900">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div className="bg-white border border-gray-300 rounded-lg p-4 space-y-3">
            <h4 className="font-semibold text-gray-900">Customer Info</h4>

            <div>
              <label className="block text-sm font-medium text-gray-700">Customer Name</label>
              <input
                type="text"
                {...register('customerName')}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="Optional"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Phone Number</label>
              <input
                type="tel"
                {...register('customerPhone')}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="Optional"
              />
            </div>
          </div>

          {/* Payment & Date */}
          <div className="bg-white border border-gray-300 rounded-lg p-4 space-y-3">
            <h4 className="font-semibold text-gray-900">Payment</h4>

            <div>
              <label className="block text-sm font-medium text-gray-700">Sale Date</label>
              <input
                type="date"
                {...register('saleDate', { required: 'Date is required' })}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
              {errors.saleDate && <p className="text-red-500 text-sm mt-1">{errors.saleDate.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Payment Method</label>
              <select
                {...register('paymentMethod')}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="cash">Cash</option>
                <option value="card">Card</option>
                <option value="mobile_money">Mobile Money</option>
                <option value="check">Check</option>
              </select>
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white border border-gray-300 rounded-lg p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
            <textarea
              {...register('notes')}
              rows={2}
              className="block w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              placeholder="Add notes..."
            />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-3 pt-4 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting || cartItems.length === 0}
          className="px-6 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Processing...' : 'Complete Sale'}
        </button>
      </div>
    </form>
  );
};

export default POSForm;
