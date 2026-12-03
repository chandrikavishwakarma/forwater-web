import { ClipboardList, Menu, Phone, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/useCart';
import { COMPANY_INFO } from '../data/navigation';
import AnnouncementBar from './AnnouncementBar';
import MobileMenu from './MobileMenu';
import Navigation from './Navigation';

export default function Header({ onOpenSearch, onOpenAccount }) {
  const { totalCount, setIsBagOpen } = useCart();
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <AnnouncementBar />
      <header
        className={`sticky top-0 z-40 transition-colors duration-300 border-b ${
          isScrolled
            ? 'bg-[#F6F5F0]/95 backdrop-blur-xs border-[#D8D5CC]'
            : 'bg-[#F6F5F0] border-[#D8D5CC]/60'
        }`}
      >
        <div className="atelier-container h-[72px] flex items-center justify-between gap-6">
          {/* Left: Mobile hamburger + Brand Wordmark */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-1.5 -ml-1.5 text-[#050B1B] hover:opacity-70 transition-opacity cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.4} />
            </button>

            <Link
              to="/"
              className="font-editorial text-[23px] sm:text-[25px] tracking-[0.18em] text-[#050B1B] uppercase leading-none"
            >
              FORWATER
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <Navigation
            activeMenuId={activeMenuId}
            onHoverMenu={setActiveMenuId}
            onCloseMenu={() => setActiveMenuId(null)}
          />

          {/* Right: Utility Icons */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search services and resources"
              className="p-1.5 text-[#050B1B] hover:text-[#77766F] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.4} />
            </button>

            <a
              href={COMPANY_INFO.phoneHref}
              aria-label={`Call ${COMPANY_INFO.phone}`}
              className="p-1.5 text-[#050B1B] hover:text-[#77766F] transition-colors"
            >
              <Phone className="w-[18px] h-[18px]" strokeWidth={1.4} />
            </a>

            <button
              type="button"
              onClick={
                totalCount > 0 ? () => setIsBagOpen(true) : onOpenAccount
              }
              aria-label={`Request service (${totalCount} selected)`}
              className="relative p-1.5 -mr-1.5 flex items-center gap-1.5 text-[#050B1B] hover:text-[#77766F] transition-colors cursor-pointer"
            >
              <ClipboardList className="w-[18px] h-[18px]" strokeWidth={1.4} />
              <span className="text-[12px] tracking-[0.04em] tabular-nums">
                {totalCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenSearch={() => {
          setMobileMenuOpen(false);
          onOpenSearch();
        }}
      />
    </>
  );
}
