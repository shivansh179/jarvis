import { ArrowRight } from "lucide-react";

const CollectionsSection = () => {

    const collectionsData = [
        {
          title: "Pure Essentials",
          subtitle: "Organic Grains, Pulses & Ghee",
          image: "bg-gradient-to-br from-green-200 to-green-400",
          href:"/assets/PureEssentials.jpg",
          highlighted: false,
          productCount: 45
        },
        {
          title: "Automotive Care",
          subtitle: "Car Accessories & Detailing",
          image: "bg-gradient-to-br from-blue-200 to-blue-500",
          href:"/assets/CarCare.png",
          highlighted: true,
          productCount: 32
        },
        {
          title: "Exquisite Jewellery",
          subtitle: "Handcrafted Precious Pieces",
          image: "bg-gradient-to-br from-yellow-200 to-yellow-400",
          href:"/assets/jwellery.jpg",
          highlighted: false,
          productCount: 28
        },
        {
          title: "Natural Beauty",
          subtitle: "Organic Skincare & Wellness",
          image: "bg-gradient-to-br from-pink-200 to-pink-400",
          href:"/assets/NaturalBeauty.jpg",
          highlighted: false,
          productCount: 67
        },
        {
          title: "Home Decor",
          subtitle: "Premium Living Essentials",
          image: "bg-gradient-to-br from-purple-200 to-purple-400",
          href:"/assets/HomeDecor.jpg",
          highlighted: false,
          productCount: 54
        },
        {
          title: "Fashion Wear",
          subtitle: "Contemporary Style Collection",
          image: "bg-gradient-to-br from-indigo-200 to-indigo-400",
          href:"/assets/Fashion.jpg",
          highlighted: false,
          productCount: 89
        }
      ];


    return (
      <section className="py-8 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 sm:mb-12">
            <div className="mb-6 lg:mb-0">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Our Curated Collections</h2>
              <p className="text-gray-600 max-w-2xl text-sm sm:text-base">
                Explore our thoughtfully selected categories, where every item meets our stringent verification standards for quality and authenticity.
              </p>
            </div>
            <button className="hidden lg:flex items-center px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-full font-medium hover:bg-gray-900 hover:text-white transition-colors">
              Explore our collections
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
  
          {/* Horizontal Scrollable Gallery */}
          <div className="overflow-x-auto overflow-y-hidden">
            <div className="flex space-x-4 sm:space-x-6 pb-4 w-max">
              {collectionsData.map((collection, index) => (
                <div key={index} className="flex-shrink-0 w-48 sm:w-64 group cursor-pointer">
                  <div className={`relative w-full h-48 sm:h-64 rounded-lg mb-4 overflow-hidden transition-transform group-hover:scale-105 ${
                    collection.highlighted ? 'ring-2 ring-blue-400' : ''
                  }`}>
                    {/* Background gradient as fallback */}
                    <div className={`absolute inset-0 ${collection.image}`}></div>
                    
                    {/* Image */}
                    <img 
                      src={collection.href} 
                      className="relative z-10 h-full w-full object-cover rounded-lg" 
                      alt={collection.title}
                      onError={(e) => {
                        // Hide image if it fails to load, show gradient background
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                    
                    {/* Product count overlay */}
                    <div className="absolute bottom-4 left-4 z-20 bg-white bg-opacity-90 backdrop-blur-sm rounded-full px-3 py-1 shadow-sm">
                      <span className="text-xs font-medium text-gray-700">{collection.productCount} items</span>
                    </div>
                  </div>
                  
                  <div className="px-1">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">{collection.title}</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">{collection.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Mobile CTA Button */}
          <div className="mt-8 text-center lg:hidden">
            <button className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-full font-medium hover:bg-gray-900 hover:text-white transition-colors">
              Explore our collections
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>
    );
  };
  
  export default CollectionsSection;