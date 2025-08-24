const HeroSection = () => {
    return (
      <section>
        <div className="relative h-[85vh]">       
          {/* Full Background */}
          <div className="absolute inset-0">
            <div className="w-full h-full bg-gray-300"></div>
          </div>
    
          {/* Content at Bottom */}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-end pb-16 text-center">
            <div className="w-full">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Curated Quality, Verified for You.
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                Experience a new standard of online shopping with products and services meticulously vetted for their excellence and unwavering authenticity.
              </p>
              <button className="px-8 py-3 bg-transparent border-2 border-gray-900 text-gray-900 rounded-full font-medium hover:bg-gray-900 hover:text-white transition-colors">
                Explore our collections
              </button>
            </div>
          </div>
        </div>
  
        {/* Next section placeholder */}
        <div className="bg-black h-20 flex flex-row justify-between items-center">
            <span className="text-white">Get your own Bundle 4 Products @1399</span>
            <span className="text-white">Get 15% + 5% on all Prepaid order</span>
            <span className="text-white">Get 15% + 5% on all Prepaid order</span>
            <span className="text-white">Get 15% + 5% on all Prepaid order</span>
        </div>
      </section>
    );
  };
  
  export default HeroSection;
  