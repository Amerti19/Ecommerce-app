import React, { useContext, useState } from 'react';
import { EcommerceContext } from '../context/EcommerceContext';
import { UserContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus, FaShoppingCart } from 'react-icons/fa';

function Cart() {
  const { state, dispatch } = useContext(EcommerceContext);
  const { cart } = state;
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [selectedProductId, setSelectedProductId] = useState(cart.length > 0 ? cart[0].id : null);

  const removeFromCart = (item) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: item });
    if (selectedProductId === item.id) {
      const remaining = cart.filter(i => i.id !== item.id);
      setSelectedProductId(remaining.length > 0 ? remaining[0].id : null);
    }
  };

  const updateQuantity = (item, quantity) => {
    if (quantity < 1) return;
    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { id: item.id, quantity } });
  };

  const handleCheckout = () => {
    if (!user) {
      alert('Please log in to proceed to checkout.');
      navigate('/login');
      return;
    }
    if (!selectedProductId) {
      alert('Please select a product to checkout.');
      return;
    }
    const selectedProduct = cart.find(item => item.id === selectedProductId);
    navigate('/checkout', { state: { cart: [selectedProduct] } });
  };

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const selectedProductTotal = selectedProductId 
    ? cart.find(item => item.id === selectedProductId)?.price * cart.find(item => item.id === selectedProductId)?.quantity
    : 0;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center animate-fadeIn">
        <div className="text-center">
          <div className="w-32 h-32 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaShoppingCart className="w-16 h-16 text-gray-400 dark:text-gray-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Your cart is empty
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md">
            Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
          </p>
          <button
            onClick={() => navigate('/products')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200 hover:scale-105 shadow-lg"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Shopping Cart
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          {cart.length} item{cart.length !== 1 ? 's' : ''} in your cart
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item, index) => (
            <div
              key={item.id}
              style={{ animationDelay: `${index * 100}ms` }}
              className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 p-6 animate-slideIn"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                {/* Selection Radio */}
                <div className="flex items-center">
                  <input
                    type="radio"
                    name="selectedProduct"
                    checked={selectedProductId === item.id}
                    onChange={() => setSelectedProductId(item.id)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>

                {/* Product Image */}
                <div className="flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm capitalize">
                    {item.category}
                  </p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white mt-2">
                    ${item.price}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => updateQuantity(item, item.quantity - 1)}
                    className="p-2 rounded-lg bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors duration-200"
                  >
                    <FaMinus className="w-3 h-3" />
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={e => updateQuantity(item, Number(e.target.value))}
                    className="w-16 text-center py-2 px-3 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={() => updateQuantity(item, item.quantity + 1)}
                    className="p-2 rounded-lg bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors duration-200"
                  >
                    <FaPlus className="w-3 h-3" />
                  </button>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeFromCart(item)}
                  className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200"
                >
                  <FaTrash className="w-4 h-4" />
                </button>

                {/* Item Total */}
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Order Summary
            </h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Cart Total:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Selected Item:</span>
                <span>
                  {selectedProductId ? `$${selectedProductTotal.toFixed(2)}` : "$0.00"}
                </span>
              </div>
              <div className="border-t border-gray-200 dark:border-slate-600 pt-4">
                <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white">
                  <span>Checkout Total:</span>
                  <span>
                    {selectedProductId ? `$${selectedProductTotal.toFixed(2)}` : "$0.00"}
                  </span>
                </div>
              </div>
            </div>

            {selectedProductId && (
              <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  You've selected: {cart.find(item => item.id === selectedProductId)?.name}
                </p>
              </div>
            )}

            <button
              onClick={handleCheckout}
              disabled={!selectedProductId}
              className={`
                w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200
                ${selectedProductId
                  ? 'bg-blue-600 hover:bg-blue-700 hover:scale-105 shadow-lg'
                  : 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed'
                }
              `}
            >
              {selectedProductId ? 'Proceed to Checkout' : 'Select an Item'}
            </button>

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 text-center">
              Select a product above to proceed with checkout
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;