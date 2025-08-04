import React, { useContext } from 'react';
import { EcommerceContext } from '../context/EcommerceContext';

function CategoryFilter() {
  const { state, dispatch } = useContext(EcommerceContext);
  const { filters } = state;
  
  const categories = [
    { id: 'all', name: 'All Products', icon: '🛍️' },
    { id: 'electronics', name: 'Electronics', icon: '📱' },
    { id: 'clothing', name: 'Clothing', icon: '👕' },
    { id: 'footwear', name: 'Footwear', icon: '👟' },
    { id: 'home', name: 'Home', icon: '🏠' },
    { id: 'accessories', name: 'Accessories', icon: '🎒' },
  ];

  const filterByCategory = (category) => {
    dispatch({ type: 'SET_FILTERS', payload: { category } });
  };

  return (
    <div className="animate-slideIn">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100 dark:border-slate-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Categories
        </h3>
        
        {/* Mobile: Horizontal scroll */}
        <div className="flex space-x-2 overflow-x-auto pb-2 sm:hidden">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => filterByCategory(category.id)}
              className={`
                flex-shrink-0 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200
                ${filters.category === category.id
                  ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                }
              `}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Desktop: Grid layout */}
        <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => filterByCategory(category.id)}
              className={`
                group flex flex-col items-center p-4 rounded-xl font-medium text-sm transition-all duration-200 hover:scale-105
                ${filters.category === category.id
                  ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                  : 'bg-gray-50 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-600 hover:shadow-md'
                }
              `}
            >
              <span className="text-2xl mb-2 group-hover:animate-bounce-custom">
                {category.icon}
              </span>
              <span className="text-center leading-tight">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CategoryFilter;