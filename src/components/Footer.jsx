import { MapPin } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS, REGIONS } from '../data/editorial';
import { COMPANY_INFO } from '../data/navigation';
import Newsletter from './Newsletter';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const [region, setRegion] = useState(REGIONS[0]);

  return (
    <footer id="footer" className="bg-[#050B1B] text-[#F6F5F0]">
      <div className="atelier-container py-16 md:py-20">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/15">
          {/* Columns 1–3 */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h3 className="text-[13.5px] font-medium text-[#F6F5F0] pb-3.5 mb-5 border-b border-white/20">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[13px] text-[#EFEEE8]/75 hover:text-[#F6F5F0] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 4: Official Contact & Newsletter */}
          <div className="lg:col-span-6 lg:pl-10">
            <Newsletter />

            <div className="mt-10 pt-8 border-t border-white/10 text-[13px] text-[#EFEEE8]/85 space-y-1.5">
              <p className="font-medium text-[#F6F5F0]">{COMPANY_INFO.company}</p>
              <p>{COMPANY_INFO.address}</p>
              <p className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:text-white underline underline-offset-4"
                >
                  {COMPANY_INFO.phone}
                </a>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="hover:text-white underline underline-offset-4"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Utility Row */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-[12.5px] text-[#EFEEE8]/75">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              to="/"
              className="font-editorial text-[18px] tracking-[0.18em] text-[#F6F5F0] uppercase"
            >
              {COMPANY_INFO.brand}
            </Link>
            <span>
              © {CURRENT_YEAR} {COMPANY_INFO.company}
            </span>
            <span>NH Water Well License #1</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={COMPANY_INFO.website}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              forwater.com
            </a>

            <label className="inline-flex items-center gap-2 border border-white/25 px-3 py-1.5 text-[12px] text-[#F6F5F0]">
              <MapPin className="w-3.5 h-3.5 text-[#EFEEE8]/75" strokeWidth={1.4} />
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                aria-label="Select New Hampshire service region"
                className="bg-transparent text-[#F6F5F0] focus:outline-none cursor-pointer"
              >
                {REGIONS.map((reg) => (
                  <option key={reg} value={reg} className="bg-[#050B1B] text-[#F6F5F0]">
                    {reg}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>
    </footer>
  );
}
