'use client'

import { useState } from "react";

const ProductDiscovery = () => {
    const [activeFilter, setActiveFilter] = useState("All Products");
  
  
    const dummyProducts = [
        {
          id: 1,
          name: "Premium Wireless Headphones",
          href:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2lyZWxlc3MlMjBoZWFkcGhvbmVzfGVufDB8fDB8fHww",
          price: 299,
          originalPrice: 399,
          discount: 25,
          image: "bg-gradient-to-br from-purple-400 to-pink-400",
          category: "Electronics",
          rating: 4.8,
          reviews: 124
        },
        {
          id: 2,
          name: "Organic Face Serum",
          href:"https://images.unsplash.com/photo-1575508945826-d2412b1b1747?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8T3JnYW5pYyUyMEZhY2UlMjBTZXJ1bXxlbnwwfHwwfHx8MA%3D%3D",
          price: 49,
          originalPrice: 65,
          discount: 25,
          image: "bg-gradient-to-br from-green-400 to-blue-400",
          category: "Beauty",
          rating: 4.9,
          reviews: 89
        },
        {
          id: 3,
          name: "Smart Fitness Watch",
          href:"https://images.unsplash.com/photo-1593198805047-b97ea2348680?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8JUUyJTgyJUI5NDklMjAlRTIlODIlQjk2NSUyMCUyMDIwJTI1JTIwU21hcnQlMjBGaXRuZXNzJTIwV2F0Y2h8ZW58MHx8MHx8fDA%3D",
          price: 199,
          originalPrice: 249,
          discount: 20,
          image: "bg-gradient-to-br from-blue-400 to-purple-400",
          category: "Electronics",
          rating: 4.7,
          reviews: 203
        },
        {
          id: 4,
          name: "Artisan Coffee Beans",
          href:"https://plus.unsplash.com/premium_photo-1675435644687-562e8042b9db?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Q29mZmVlJTIwQmVhbnN8ZW58MHx8MHx8fDA%3D",
          price: 24,
          originalPrice: 32,
          discount: 25,
          image: "bg-gradient-to-br from-yellow-400 to-orange-400",
          category: "Food",
          rating: 4.6,
          reviews: 67
        },
        {
          id: 5,
          name: "Luxury Silk Scarf",
          href:"https://images.unsplash.com/photo-1609803384069-19f3e5a70e75?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8THV4dXJ5JTIwU2lsayUyMFNjYXJmfGVufDB8fDB8fHww",
          price: 89,
          originalPrice: 120,
          discount: 26,
          image: "bg-gradient-to-br from-pink-400 to-red-400",
          category: "Fashion",
          rating: 4.8,
          reviews: 45
        },
        {
          id: 6,
          name: "Smart Home Speaker",
          href:"https://images.unsplash.com/photo-1655976796910-b239b1a1a41c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U21hcnQlMjBIb21lJTIwU3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3D",
          price: 149,
          originalPrice: 199,
          discount: 25,
          image: "bg-gradient-to-br from-gray-400 to-gray-600",
          category: "Electronics",
          rating: 4.5,
          reviews: 156
        }
      ];

      

    return (
      <section className="py-8 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">
            Discover Products
          </h2>
  
          {/* Filter Tabs */}
          <div className="flex justify-center mb-8 overflow-x-auto">
            <div className="flex bg-gray-100 rounded-full p-1 min-w-max">
              {["All Products", "Best Sellers", "Sale Products"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 sm:px-6 py-2 rounded-full font-medium transition-colors text-sm sm:text-base whitespace-nowrap ${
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
          <div className="flex gap-4 sm:gap-6 pb-4 pt-4 overflow-x-auto scrollbar-hide flex-nowrap">
            {dummyProducts.map((product) => (
              <div
                key={product.id}
                className="flex-shrink-0 w-48 sm:w-64 group cursor-pointer"
              >
                <div className="relative">
                  <div className={`w-full h-48 sm:h-64 ${product.image} rounded-lg mb-4`}>
                    <img src={product.href} className="h-full w-full object-cover" alt="" />
                  </div>
                  <span className="absolute -top-2 left-1/2 transform -translate-x-1/2 -rotate-12 bg-orange-600 text-white text-xs sm:text-sm font-semibold px-2 sm:px-3 py-1 rounded-full shadow-md z-10">
                    -{product.discount}%
                  </span>
                </div>
                <h3 className="text-sm sm:text-lg font-medium text-gray-900 mb-1">
                  {product.name}
                </h3>
                <div className="flex items-center space-x-2">
                  <span className="text-base sm:text-lg font-bold">₹{product.price}</span>
                  <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                </div>
              </div>
            ))}
          </div>
  
          {/* Search Section */}
          <div className="bg-gray-50 rounded-lg p-4 sm:p-8 text-center mt-12">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              Find the Perfect Product or Service
            </h3>
            <p className="text-gray-600 mb-6 text-sm sm:text-base">
              Search for products or services and get exactly what you need
            </p>
  
            <div className="flex flex-col sm:flex-row max-w-2xl mx-auto space-y-2 sm:space-y-0">
              <select className="px-4 py-3 bg-gray-900 text-white rounded-lg sm:rounded-l-lg sm:rounded-r-none font-medium">
                <option>All Products</option>
                <option>Electronics</option>
                <option>Beauty</option>
                <option>Fashion</option>
                <option>Home</option>
              </select>
              <input
                type="text"
                placeholder="Search for anything here"
                className="flex-1 px-4 py-3 border border-gray-300 text-black rounded-lg sm:rounded-none focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
              <button className="px-6 py-3 bg-orange-500 text-white rounded-lg sm:rounded-r-lg sm:rounded-l-none font-medium hover:bg-orange-600 transition-colors">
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