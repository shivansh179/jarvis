'use client'

import React from "react";

import Header from '../Components/Header';
import HeroSection from '../Components/HeroSection';
import CollectionsSection from '../Components/CollectionsSection';
import DiscoverySection from '../Components/DiscoverySection';
import ProductDiscovery from '../Components/ProductDiscovery';
import TopProducts from '../Components/TopProducts';
import PromiseSection from '../Components/PromiseSection';
import RewardsSection from '../Components/RewardsSection';
import Footer from '../Components/Footer';


const JarvisHomepage = () => {
  return (
    <div className="min-h-screen bg-white"> 
      <Header />
      <HeroSection />
      <CollectionsSection />
      <DiscoverySection />
      <ProductDiscovery />
      <TopProducts />
      <PromiseSection />
      <RewardsSection />
      <Footer />
    </div>
  );
};

export default JarvisHomepage;