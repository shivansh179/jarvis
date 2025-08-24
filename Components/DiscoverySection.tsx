import React, { useState } from 'react';
import { Search, Heart, ShoppingCart, User, ChevronDown, Star, Shield, CreditCard, Truck, Award, ArrowRight } from 'lucide-react';


// Discovery Section Component
const DiscoverySection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="w-full h-96 bg-blue-100 border-2 border-blue-400 rounded-lg"></div>
          
          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Discover Uniquely Crafted Products
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We believe that the products you choose for your home and life should inspire and fascinate you. Our curated collection of unique items is meticulously selected to help you revamp your living space with stunning pieces that reflect your style and personality. Each item tells a story, blending thoughtful design with exceptional craftsmanship.
            </p>
            <button className="px-8 py-3 bg-transparent border-2 border-gray-900 text-gray-900 rounded-full font-medium hover:bg-gray-900 hover:text-white transition-colors">
              Learn more
              <ArrowRight className="w-4 h-4 ml-2 inline" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiscoverySection;