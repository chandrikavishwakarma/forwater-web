import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { PRIMARY_NAV_ITEMS } from '../data/navigation';

export default function Navigation({
  activeMenuId,
  onHoverMenu,
  onCloseMenu,
}) {
  const { pathname } = useLocation();
  const activeItem = PRIMARY_NAV_ITEMS.find((item) => item.id === activeMenuId);

  return (
    <div onMouseLeave={onCloseMenu}>
      <nav
        aria-label="Primary Navigation"
        className="hidden lg:flex items-center gap-6 xl:gap-8"
      >
        {PRIMARY_NAV_ITEMS.map((item) => {
          const isRouteActive =
            item.to === '/'
              ? pathname === '/'
              : pathname === item.to ||
                (item.to === '/services' && pathname.startsWith('/services'));
          const isMenuOpen = item.id === activeMenuId;

          return (
            <Link
              key={item.id}
              to={item.to}
              onMouseEnter={() => onHoverMenu(item.id)}
              onFocus={() => onHoverMenu(item.id)}
              onClick={onCloseMenu}
              aria-expanded={isMenuOpen}
              className={`text-[13px] tracking-[0.015em] py-1 transition-colors cursor-pointer atelier-link-underline ${
                isRouteActive || isMenuOpen
                  ? 'text-[#050B1B] is-active'
                  : 'text-[#050B1B]/85 hover:text-[#050B1B]'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block fixed left-0 right-0 top-auto bg-[#F6F5F0] border-t border-b border-[#D8D5CC] z-40"
          >
            <div className="atelier-container py-12 grid grid-cols-12 gap-10">
              <div className="col-span-4 pr-8 border-r border-[#D8D5CC]/70">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#77766F] mb-3">
                  {activeItem.label}
                </p>
                <h3 className="font-editorial text-[28px] leading-[1.18] text-[#050B1B] mb-3">
                  {activeItem.featuredTitle}
                </h3>
                <p className="text-[13px] leading-relaxed text-[#77766F]">
                  {activeItem.featuredDescription}
                </p>
              </div>

              <div className="col-span-7 grid grid-cols-2 gap-10 pl-4">
                {activeItem.columns.map((col) => (
                  <div key={col.heading}>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#77766F] mb-4">
                      {col.heading}
                    </p>
                    <ul className="space-y-2.5">
                      {col.links.map((link) => (
                        <li key={link.label}>
                          {link.to ? (
                            <Link
                              to={link.to}
                              onClick={onCloseMenu}
                              className="group inline-flex items-center gap-2 text-[14px] text-[#050B1B] hover:text-[#77766F] transition-colors"
                            >
                              <span>{link.label}</span>
                              <ArrowRight
                                className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                                strokeWidth={1.5}
                              />
                            </Link>
                          ) : (
                            <a
                              href={link.href}
                              onClick={onCloseMenu}
                              className="group inline-flex items-center gap-2 text-[14px] text-[#050B1B] hover:text-[#77766F] transition-colors"
                            >
                              <span>{link.label}</span>
                              <ArrowRight
                                className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                                strokeWidth={1.5}
                              />
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="col-span-1 flex justify-end items-start">
                <button
                  type="button"
                  onClick={onCloseMenu}
                  aria-label="Close navigation menu"
                  className="p-1.5 text-[#77766F] hover:text-[#050B1B] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
