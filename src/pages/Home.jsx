import { useState } from 'react';
import AccountModal from '../components/AccountModal';
import BagDrawer from '../components/BagDrawer';
import Benefits from '../components/Benefits';
import CategoryNavigation from '../components/CategoryNavigation';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ScrollToTop from '../components/ScrollToTop';
import SearchOverlay from '../components/SearchOverlay';
import CustomerAssistance from '../sections/CustomerAssistance';
import DesignObjects from '../sections/DesignObjects';
import FeaturedCollection from '../sections/FeaturedCollection';
import FeaturedEditorial from '../sections/FeaturedEditorial';
import FullWidthEditorial from '../sections/FullWidthEditorial';
import IncenseCollection from '../sections/IncenseCollection';
import LifestyleCollection from '../sections/LifestyleCollection';
import NotableProducts from '../sections/NotableProducts';
import RecommendedReading from '../sections/RecommendedReading';
import RelatedProducts from '../sections/RelatedProducts';

export default function Home() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [modalMode, setModalMode] = useState(null);
  const [activeCategory, setActiveCategory] = useState('');

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#050B1B]">
      <Header
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setModalMode('account')}
      />

      <main className="flex-1">
        {/* C. Hero Section */}
        <Hero />

        {/* D. Category Navigation */}
        <CategoryNavigation
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* E. Featured Collection */}
        <FeaturedCollection />

        {/* F. Featured Editorial Banner */}
        <FeaturedEditorial />

        {/* G. Notable Home Fragrance Products */}
        <NotableProducts
          activeCategory={activeCategory}
          onClearCategory={() => setActiveCategory('')}
        />

        {/* H. Full-Width Editorial Image Section */}
        <FullWidthEditorial />

        {/* I. Incense Collection */}
        <IncenseCollection />

        {/* J. Lifestyle / Pet Collection */}
        <LifestyleCollection />

        {/* K. Related Products */}
        <RelatedProducts />

        {/* L. Design Objects */}
        <DesignObjects />

        {/* M. Customer Assistance (Aromatic Advice) */}
        <CustomerAssistance
          onOpenConsultation={() => setModalMode('consultation')}
        />

        {/* N. Recommended Reading */}
        <RecommendedReading />

        {/* O. Benefits Section */}
        <Benefits />
      </main>

      {/* P. Footer */}
      <Footer />

      {/* Overlays & Drawers */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <BagDrawer />
      <AccountModal
        isOpen={Boolean(modalMode)}
        initialMode={modalMode || 'account'}
        onClose={() => setModalMode(null)}
      />
      <ScrollToTop />
    </div>
  );
}
