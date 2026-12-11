import React from 'react';
import { ShopProvider } from './context/ShopContext';
import { TopBar } from './components/Header/TopBar';
import { MainHeader } from './components/Header/MainHeader';
import { Navbar } from './components/Header/Navbar';
import { HeroBanner } from './components/Hero/HeroBanner';
import { Features } from './components/Hero/Features';
import { CategorySlider } from './components/Categories/CategorySlider';
import { ProductGrid } from './components/Products/ProductGrid';
import { BrandStrip } from './components/Brands/BrandStrip';
import { Stats } from './components/Brands/Stats';
import { Newsletter } from './components/Footer/Newsletter';
import { Footer } from './components/Footer/Footer';
import { QuickViewModal } from './components/Products/QuickViewModal';
import { MobileMenu } from './components/Interactive/MobileMenu';
import { Toast } from './components/Interactive/Toast';

export function App() {
  return (
    <ShopProvider>
      <div className="min-h-screen bg-[#f4f6f9] flex flex-col selection:bg-gold-500 selection:text-white">
        <TopBar />
        <MainHeader />
        <Navbar />
        <main className="flex-1">
          <HeroBanner />
          <Features />
          <CategorySlider />
          <ProductGrid />
          <BrandStrip />
          <Stats />
        </main>
        <Newsletter />
        <Footer />
        
        {/* Interactive Overlays (Read-Only) */}
        <QuickViewModal />
        <MobileMenu />
        <Toast />
      </div>
    </ShopProvider>
  );
}

export default App;
