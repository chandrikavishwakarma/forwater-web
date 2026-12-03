import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ALL_PRODUCTS } from '../data/products';

const SUGGESTED_QUERIES = [
  'Well Drilling',
  'Pump',
  'Filtration',
  'Hydrofracturing',
  'Water Testing',
];

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setQuery('');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return ALL_PRODUCTS.slice(0, 4);
    return ALL_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.notes.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed)
    );
  }, [query]);

  const handleNavigate = (product) => {
    handleClose();
    navigate(product.to || '/services');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#050B1B]/35 backdrop-blur-[2px]"
          onClick={handleClose}
        >
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#F6F5F0] border-b border-[#D8D5CC] max-h-[88vh] overflow-y-auto"
          >
            <div className="atelier-container py-8 md:py-12">
              <div className="flex items-center justify-between gap-4 border-b border-[#050B1B]/25 pb-4">
                <div className="flex items-center gap-3 flex-1">
                  <Search
                    className="w-5 h-5 text-[#77766F] shrink-0"
                    strokeWidth={1.4}
                  />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search well drilling, pump service, water testing, or hydrofracturing..."
                    className="w-full bg-transparent text-[#050B1B] placeholder-[#77766F] text-[16px] md:text-[20px] font-editorial focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close search"
                  className="p-2 text-[#050B1B] hover:text-[#77766F] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.4} />
                </button>
              </div>

              {/* Quick Suggestions */}
              <div className="flex flex-wrap items-center gap-2.5 mt-5 mb-8">
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#77766F] mr-2">
                  Suggested:
                </span>
                {SUGGESTED_QUERIES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3 py-1 text-[12px] border border-[#D8D5CC] bg-[#EFEEE8]/60 text-[#050B1B] hover:bg-[#050B1B] hover:text-[#F6F5F0] hover:border-[#050B1B] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Search Results */}
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#77766F] mb-5">
                  {query.trim()
                    ? `${results.length} Services found`
                    : 'Core Services'}
                </p>

                {results.length === 0 ? (
                  <p className="py-10 text-[15px] text-[#77766F]">
                    No services matched “{query}”. Try searching for well
                    drilling, pump, filtration, or hydrofracturing.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {results.slice(0, 8).map((product) => (
                      <div
                        key={product.id}
                        className="group border border-[#D8D5CC]/70 bg-[#EFEEE8]/50 p-4 flex flex-col justify-between"
                      >
                        <div>
                          <div className="aspect-[3/4] overflow-hidden bg-[#EFEEE8] mb-4">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover editorial-image-zoom"
                            />
                          </div>
                          <p className="text-[11px] uppercase tracking-[0.12em] text-[#77766F] mb-1">
                            {product.category}
                          </p>
                          <h4 className="font-editorial text-[20px] text-[#050B1B] leading-snug mb-1">
                            {product.name}
                          </h4>
                          <p className="text-[12px] text-[#77766F] mb-3">
                            {product.notes}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#D8D5CC]/70 flex items-center justify-between">
                          <span className="text-[12px] text-[#77766F]">
                            {product.size}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleNavigate(product)}
                            className="inline-flex items-center gap-1.5 text-[12px] text-[#050B1B] hover:text-[#77766F] transition-colors cursor-pointer"
                          >
                            <span>View service</span>
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
