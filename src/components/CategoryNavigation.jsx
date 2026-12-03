import { ArrowDownRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HOME_CATEGORIES } from '../data/navigation';

export default function CategoryNavigation({ activeCategory, onSelectCategory }) {
  return (
    <nav
      aria-label="Service Categories"
      className="bg-[#EFEEE8]/65 border-b border-[#D8D5CC]"
    >
      <div className="atelier-container">
        <div className="flex items-center gap-6 md:gap-0 md:justify-between overflow-x-auto no-scrollbar py-5">
          {HOME_CATEGORIES.map((cat, idx) => {
            const isSelected = activeCategory === cat.label;
            return (
              <div
                key={cat.id}
                className={`flex items-center shrink-0 ${
                  idx !== 0 ? 'md:border-l md:border-[#D8D5CC] md:pl-6 lg:pl-8' : ''
                }`}
              >
                <Link
                  to={cat.to}
                  onClick={() => onSelectCategory?.(cat.label)}
                  className={`group inline-flex items-center gap-2.5 text-[13.5px] tracking-[0.015em] py-1 transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'text-[#050B1B] font-medium'
                      : 'text-[#050B1B]/80 hover:text-[#050B1B]'
                  }`}
                >
                  <span className="text-[11px] text-[#77766F] tabular-nums">
                    {cat.count}
                  </span>
                  <span className="atelier-link-underline">{cat.label}</span>
                  <ArrowDownRight
                    className="w-3.5 h-3.5 text-[#77766F] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-all"
                    strokeWidth={1.4}
                  />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
