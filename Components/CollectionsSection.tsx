import { ArrowRight } from "lucide-react";

const CollectionsSection = () => {
    const collections = [
      {
        title: "Pure Essentials",
        subtitle: "Unbranded: Grains, Pulses, & Ghee",
        highlighted: false
      },
      {
        title: "Automotive Accents",
        subtitle: "Car Ghar: Accessories & Car Care",
        highlighted: true
      },
      {
        title: "Exquisite Jewellery",
        subtitle: "By Zevar King",
        highlighted: false
      },
      {
        title: "Natural Beauty",
        subtitle: "By Love Earth: Skin Ca...",
        highlighted: false
      },
      {
        title: "Home Decor",
        subtitle: "Premium Collection",
        highlighted: false
      },
      {
        title: "Fashion Wear",
        subtitle: "Latest Trends",
        highlighted: false
      }
    ];
  
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Curated Collections</h2>
              <p className="text-gray-600 max-w-2xl">
                Explore our thoughtfully selected categories, where every item meets our stringent verification standards for quality and authenticity.
              </p>
            </div>
            <button className="hidden md:flex items-center px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-full font-medium hover:bg-gray-900 hover:text-white transition-colors">
              Explore our collections
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
  
          {/* Horizontal Scrollable Gallery */}
          <div className="overflow-x-auto overflow-y-hidden">
            <div className="flex space-x-6 pb-4 w-max">
              {collections.map((collection, index) => (
                <div key={index} className="flex-shrink-0 w-64 group cursor-pointer">
                  <div className={`w-full h-64 rounded-lg mb-4 transition-transform group-hover:scale-105 ${
                    collection.highlighted ? 'bg-blue-100 border-2 border-blue-400' : 'bg-gray-300'
                  }`}></div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{collection.title}</h3>
                  <p className="text-gray-600 text-sm">{collection.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </section>
    );
  };
  
  export default CollectionsSection;