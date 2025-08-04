import React, { useContext, useState, useEffect } from "react";
import { EcommerceContext } from "../context/EcommerceContext";
import CategoryFilter from "./CategoryFilter";
import ProductCard from "./ProductCard";

const ProductList = ({ searchTerm = "" }) => {
  const { state } = useContext(EcommerceContext);
  const { filters } = state;
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading for better UX
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [filters.category, searchTerm]);

  // Sample product data with proper image URLs
  const allProducts = [
    {
      id: 1,
      name: "Smartphone Pro Max",
      category: "electronics",
      price: 699,
      image: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=500",
    },
    {
      id: 2,
      name: "Premium Cotton T-Shirt",
      category: "clothing",
      price: 29,
      image: "https://images.pexels.com/photos/1020585/pexels-photo-1020585.jpeg?auto=compress&cs=tinysrgb&w=500",
    },
    {
      id: 3,
      name: "Gaming Laptop Ultra",
      category: "electronics",
      price: 999,
      image: "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=500",
    },
    {
      id: 4,
      name: "Running Sneakers",
      category: "footwear",
      price: 89,
      image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=500",
    },
    {
      id: 5,
      name: "Ceramic Coffee Mug",
      category: "home",
      price: 15,
      image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=500",
    },
    {
      id: 6,
      name: "Wireless Headphones",
      category: "electronics",
      price: 199,
      image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500",
    },
    {
      id: 7,
      name: "Travel Backpack",
      category: "accessories",
      price: 45,
      image: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=500",
    },
    {
      id: 8,
      name: "Smart Watch Series",
      category: "electronics",
      price: 250,
      image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=500",
    },
    {
      id: 9,
      name: "Designer Jeans",
      category: "clothing",
      price: 49,
      image: "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=500",
    },
    {
      id: 10,
      name: "Bluetooth Speaker",
      category: "electronics",
      price: 129,
      image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=500",
    },
  ];

  // Filter products based on the selected category and search term
  const filteredProducts = allProducts.filter(
    (product) =>
      (filters.category === "all" || product.category === filters.category) &&
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="animate-fadeIn">
        <CategoryFilter />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mt-6">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden border border-gray-100 dark:border-slate-700">
              <div className="w-full h-48 sm:h-56 md:h-64 shimmer"></div>
              <div className="p-4 sm:p-5 space-y-3">
                <div className="h-6 shimmer rounded"></div>
                <div className="h-4 shimmer rounded w-3/4"></div>
                <div className="flex justify-between items-center">
                  <div className="h-8 shimmer rounded w-20"></div>
                  <div className="h-10 shimmer rounded w-24"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      <CategoryFilter />
      
      {/* Results header */}
      <div className="mt-6 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
            {searchTerm ? `Search results for "${searchTerm}"` : 'All Products'}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 sm:mt-0">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
          </p>
        </div>
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => (
            <div
              key={product.id}
              style={{ animationDelay: `${index * 100}ms` }}
              className="animate-slideIn"
            >
              <ProductCard product={product} />
            </div>
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
            <div className="w-24 h-24 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4">
              <svg className="w-12 h-12 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No products found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-md">
              {searchTerm 
                ? `We couldn't find any products matching "${searchTerm}". Try adjusting your search or browse our categories.`
                : "No products available in this category."
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;