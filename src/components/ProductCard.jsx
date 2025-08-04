import React, { useContext, useState } from 'react';
import { EcommerceContext } from '../context/EcommerceContext';

function ProductCard({ product }) {
  const { dispatch } = useContext(EcommerceContext);
  const [isLoading, setIsLoading] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const addToCart = async () => {
    setIsLoading(true);
    // Simulate API call delay for better UX
    await new Promise(resolve => setTimeout(resolve, 300));
    dispatch({ type: 'ADD_TO_CART', payload: product });
    setIsLoading(false);
  };

  return (
    <div className="group animate-fadeIn">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden border border-gray-100 dark:border-slate-700">
        {/* Image Container with fixed aspect ratio */}
        <div className="relative w-full h-48 sm:h-56 md:h-64 bg-gray-100 dark:bg-slate-700 overflow-hidden">
          {!imageLoaded && (
            <div className="absolute inset-0 shimmer rounded-t-xl"></div>
          )}
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5">
          <div className="mb-3">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 line-clamp-2">
              {product.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 capitalize mt-1">
              {product.category}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                ${product.price}
              </span>
            </div>
            
            <button
              onClick={addToCart}
              disabled={isLoading}
              className={`
                px-4 py-2 sm:px-6 sm:py-3 rounded-lg font-semibold text-sm sm:text-base
                transform transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800
                ${isLoading 
                  ? 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 hover:scale-105 active:scale-95'
                }
                text-white shadow-lg hover:shadow-xl
              `}
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span className="hidden sm:inline">Adding...</span>
                </div>
              ) : (
                <span>Add to Cart</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;