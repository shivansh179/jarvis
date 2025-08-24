const TopProducts = () => {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Top Products</h2>
            <a
              href="#"
              className="text-orange-500 font-medium hover:text-orange-600"
            >
              View all
            </a>
          </div>
  
          {/* Scrollable Product Row */}
          <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 flex-nowrap">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="flex-shrink-0 w-64 bg-white pt-4 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="relative">
                  <div className="w-full h-48 bg-gray-300 "></div>
                  <span className="absolute -top-2  pt-2 left-1/2 transform -translate-x-1/2 -rotate-12 bg-orange-600 text-white text-sm font-semibold px-3 py-1 rounded-full shadow-md z-10">
                    -20%
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-medium text-gray-900 mb-1">
                    Lorem Ipsum Dot
                  </h3>
                  <p className="text-gray-600">$199</p>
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
        `}</style>
      </section>
    );
  };
  
  export default TopProducts;