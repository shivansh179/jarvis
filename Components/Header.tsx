import { ChevronDown, Heart, Search, ShoppingCart, User } from "lucide-react";
import React from "react";


const Header = () => {
    return (
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
             {/* Navigation */}
             <nav className="hidden md:flex space-x-8">
              <div className="flex items-center space-x-1 cursor-pointer">
                <span className="text-gray-900 font-medium">Products</span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </div>
              <a href="#" className="text-gray-900 font-medium hover:text-gray-700">
                Why us
              </a>
            </nav>

            
            {/* Logo */}
            <div className="flex items-center">
              <div className="w-32 h-8 bg-gray-300 rounded flex items-center justify-center">
                <span className="text-gray-600 font-bold">JARVIS</span>
              </div>
            </div>
  
           
  
            {/* Right Icons */}
            <div className="flex items-center space-x-4">
              <Search className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-900" />
              <Heart className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-900" />
              <ShoppingCart className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-900" />
              <User className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-900" />
            </div>
          </div>
        </div>
      </header>
    );
  };
  
  export default Header;