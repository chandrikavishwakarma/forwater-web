import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Search, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, PRIMARY_NAV_ITEMS } from '../data/navigation';

export default function MobileMenu({ isOpen, onClose, onOpenSearch }) {
  const [expandedId, setExpandedId] = useState('services');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 lg:hidden bg-[#050B1B]/40"
        >
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[390px] h-full bg-[#F6F5F0] text-[#050B1B] flex flex-col border-r border-[#D8D5CC]"
          >
            {/* Mobile top bar */}
            <div className="h-[68px] px-6 border-b border-[#D8D5CC] flex items-center justify-between">
              <Link
                to="/"
                onClick={onClose}
                className="font-editorial text-[21px] tracking-[0.18em] uppercase"
              >
                FORWATER
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close mobile navigation"
                className="p-2 -mr-2 text-[#050B1B] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>
            </div>

            {/* Dedicated search trigger */}
            <div className="px-6 py-4 border-b border-[#D8D5CC]/70">
              <button
                type="button"
                onClick={onOpenSearch}
                className="w-full flex items-center justify-between py-2.5 px-3.5 border border-[#D8D5CC] bg-[#EFEEE8]/70 text-[13px] text-[#77766F] cursor-pointer"
              >
                <span>Search services, pumps, guides…</span>
                <Search className="w-4 h-4 text-[#050B1B]" strokeWidth={1.4} />
              </button>
            </div>

            {/* Drill-down Accordion Navigation */}
            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#D8D5CC]/70">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isExpanded = expandedId === item.id;
                return (
                  <div key={item.id} className="py-3.5">
                    <div className="w-full flex items-center justify-between py-1">
                      <Link
                        to={item.to}
                        onClick={onClose}
                        className="font-editorial text-[22px] text-[#050B1B]"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : item.id)
                        }
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${item.label} submenu`}
                        className="p-1.5 cursor-pointer"
                      >
                        <ChevronRight
                          className={`w-4 h-4 text-[#77766F] transition-transform duration-300 ${
                            isExpanded ? 'rotate-90 text-[#050B1B]' : ''
                          }`}
                          strokeWidth={1.5}
                        />
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-3 pb-2 pl-2 space-y-4">
                            <p className="text-[12.5px] leading-relaxed text-[#77766F]">
                              {item.featuredDescription}
                            </p>
                            {item.columns.map((col) => (
                              <div key={col.heading} className="space-y-2">
                                <p className="text-[10.5px] uppercase tracking-[0.14em] text-[#77766F]">
                                  {col.heading}
                                </p>
                                <ul className="space-y-2">
                                  {col.links.map((link) => (
                                    <li key={link.label}>
                                      {link.to ? (
                                        <Link
                                          to={link.to}
                                          onClick={onClose}
                                          className="block py-1 text-[14px] text-[#050B1B]"
                                        >
                                          {link.label}
                                        </Link>
                                      ) : (
                                        <a
                                          href={link.href}
                                          onClick={onClose}
                                          className="block py-1 text-[14px] text-[#050B1B]"
                                        >
                                          {link.label}
                                        </a>
                                      )}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="px-6 py-4 border-t border-[#D8D5CC] bg-[#EFEEE8] text-[12px] text-[#77766F] flex items-center justify-between">
              <span>Serving NH Since 1936</span>
              <a
                href={COMPANY_INFO.phoneHref}
                className="text-[#050B1B] font-medium"
              >
                {COMPANY_INFO.phone}
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
