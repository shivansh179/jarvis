const Footer = () => {
    return (
      <footer className="bg-gray-900 text-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="sm:col-span-2 md:col-span-1">
              <div className="w-32 h-8 bg-gray-700 rounded flex items-center justify-center mb-4">
                <span className="text-white font-bold">JARVIS</span>
              </div>
              <p className="text-gray-400 text-sm sm:text-base">
                Curated quality products verified for excellence and authenticity.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-sm sm:text-base">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-sm sm:text-base">Products</h4>
              <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
                <li><a href="#" className="hover:text-white">Collections</a></li>
                <li><a href="#" className="hover:text-white">Best Sellers</a></li>
                <li><a href="#" className="hover:text-white">New Arrivals</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-sm sm:text-base">Support</h4>
              <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Returns</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <p className="text-gray-400 text-sm sm:text-base">&copy; 2024 Jarvis. All rights reserved.</p>
            <div className="flex space-x-4">
              <div className="w-6 h-6 bg-gray-700 rounded cursor-pointer hover:bg-gray-600"></div>
              <div className="w-6 h-6 bg-gray-700 rounded cursor-pointer hover:bg-gray-600"></div>
              <div className="w-6 h-6 bg-gray-700 rounded cursor-pointer hover:bg-gray-600"></div>
            </div>
          </div>
        </div>
      </footer>
    );
  };

  export default Footer;