'use client'

import React, { useState, useEffect } from "react";

// Promotional Banner Component
const PromotionalBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const promotions = [
    "Get your own Bundle 4 Products @₹1399",
    "Get 15% + 5% on all Prepaid orders",
    "Free shipping above ₹999",
    "Easy 30-day returns",
  ];

  // Auto-advance for mobile
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % promotions.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [promotions.length]);

  return (
    <div className="bg-black py-4 sm:py-5 relative z-20">
      {/* Mobile Version */}
      <div className="block sm:hidden">
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {promotions.map((promo, index) => (
              <div
                key={index}
                className="w-full flex-shrink-0 text-center px-4 py-2"
              >
                <span className="text-white text-sm block">{promo}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center mt-3 space-x-2">
          {promotions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-white scale-125" : "bg-gray-500"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Desktop Version */}
      <div className="hidden sm:block overflow-x-auto">
        <div className="flex space-x-8 px-4 justify-between min-w-max">
          {promotions.map((promo, index) => (
            <span
              key={index}
              className="text-white text-sm sm:text-base whitespace-nowrap"
            >
              {promo}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const HeroSection = () => {
  return (
    <section className="relative">
      <div className="relative h-[90vh] sm:h-[85vh]">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="/assets/landing.jpg"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-end pb-8 sm:pb-16 text-center">
          <div className="w-full">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
              Curated Quality, Verified for You.
            </h1>
            <p className="text-base sm:text-xl text-gray-200 max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
              Experience a new standard of online shopping with products and
              services meticulously vetted for their excellence and unwavering
              authenticity.
            </p>
            <button className="px-6 sm:px-8 py-3 bg-transparent border-2 border-white text-white rounded-full font-medium hover:bg-white hover:text-black transition-colors">
              Explore our collections
            </button>
          </div>
        </div>
      </div>

      {/* Promotional Banner (outside hero background) */}
      <PromotionalBanner />
    </section>
  );
};

export default HeroSection;
