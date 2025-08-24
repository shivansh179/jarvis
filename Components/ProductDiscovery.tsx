'use client'

import { useState } from "react";

const ProductDiscovery = () => {
  const [activeFilter, setActiveFilter] = useState("All Products");

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Discover Products
        </h2>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-gray-100 rounded-full p-1">
            {["All Products", "Best Sellers", "Sale Products"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  activeFilter === filter
                    ? "bg-gray-900 text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Product Scrollable Gallery */}
       {/* Product Scrollable Gallery */}
<div className="flex gap-6 pb-4 pt-4 overflow-x-auto scrollbar-hide flex-nowrap">
  {[1, 2, 3, 4, 5, 6].map((item) => (
    <div
      key={item}
      className="flex-shrink-0 w-64 group cursor-pointer"
    >
      <div className="relative">
        <div className="w-full h-64 bg-gray-300 rounded-lg mb-4"></div>
        <span className="absolute -top-2 left-1/2 transform -translate-x-1/2 -rotate-12 bg-orange-600 text-white text-sm font-semibold px-3 py-1 rounded-full shadow-md z-10">
          -20%
        </span>
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-1">
        Lorem Ipsum Dot
      </h3>
      <p className="text-gray-600">$199</p>
    </div>
  ))}
</div>

        {/* Search Section */}
        <div className="bg-gray-50 rounded-lg p-8 text-center mt-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Find the Perfect Product or Service
          </h3>
          <p className="text-gray-600 mb-6">
            Search for products or services and get exactly what you need
          </p>

          <div className="flex max-w-2xl mx-auto">
            <select className="px-4 py-3 bg-gray-900 text-white rounded-l-lg font-medium">
              <option>All Products</option>
            </select>
            <input
              type="text"
              placeholder="Search for anything here"
              className="flex-1 px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
            <button className="px-6 py-3 bg-orange-500 text-white rounded-r-lg font-medium hover:bg-orange-600 transition-colors">
              Search
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default ProductDiscovery;