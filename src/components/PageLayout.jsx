import { useState } from 'react';
import AccountModal from './AccountModal';
import BagDrawer from './BagDrawer';
import Footer from './Footer';
import Header from './Header';
import ScrollToTop from './ScrollToTop';
import SearchOverlay from './SearchOverlay';

export default function PageLayout({ children }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#050B1B]">
      <Header
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setModalOpen(true)}
      />

      <main className="flex-1">{children}</main>

      <Footer />

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <BagDrawer />
      <AccountModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
      <ScrollToTop />
    </div>
  );
}

