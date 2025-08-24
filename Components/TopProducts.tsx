import { Heart, Star } from "lucide-react";

const TopProducts = () => {

 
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
      <section className="py-8 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Top Products</h2>
            <a
              href="#"
              className="text-orange-500 font-medium hover:text-orange-600 text-sm sm:text-base"
            >
              View all
            </a>
          </div>
  
          {/* Scrollable Product Row */}
          <div className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide pb-4 flex-nowrap">
            {dummyProducts.map((product) => (
              <div
                key={product.id}
                className="flex-shrink-0 w-48 pt-4 sm:w-64 bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="relative">
                  <div className={`w-full h-36 sm:h-48 ${product.image}`}>
                  <img src={product.href} className="h-full w-full object-cover" alt="" />
                  </div>
                  <span className="absolute -top-2 left-1/2 transform -translate-x-1/2 -rotate-12 bg-orange-600 text-white text-xs sm:text-sm font-semibold px-2 sm:px-3 py-1 rounded-full shadow-md z-10">
                    -{product.discount}%
                  </span>
                  <div className="absolute top-2 right-2">
                    <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-red-400 cursor-pointer" />
                  </div>
                </div>
                <div className="p-3 sm:p-4">
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current" />
                      <span className="ml-1 text-xs sm:text-sm text-gray-600">{product.rating} ({product.reviews})</span>
                    </div>
                  </div>
                  <h3 className="text-sm sm:text-lg font-medium text-gray-900 mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-base sm:text-lg font-bold text-gray-900">₹{product.price}</span>
                    <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                  </div>
                  <span className="text-xs text-gray-500">{product.category}</span>
                </div>
              </div>
            ))}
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
          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
        `}</style>
      </section>
    );
  };
  
  export default TopProducts;