'use client'

import { ChevronDown, Heart, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { headers } from "next/headers";
import { useState } from "react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-gray-600" />
            ) : (
              <Menu className="w-5 h-5 text-gray-600" />
            )}
          </button>

          {/* Navigation - Desktop */}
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
            <div className="w-24 sm:w-32 h-8 bg-gray-300 rounded flex items-center justify-center">
              <span className="text-gray-600 font-bold text-sm sm:text-base">JARVIS</span>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Search className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-900" />
            <Heart className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-900 hidden sm:block" />
            <ShoppingCart className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-900" />
            <User className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-900 hidden sm:block" />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <div className="flex items-center space-x-1 cursor-pointer">
                <span className="text-gray-900 font-medium">Products</span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </div>
              <a href="#" className="text-gray-900 font-medium">
                Why us
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;