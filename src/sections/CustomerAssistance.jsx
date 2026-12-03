import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { EDITORIAL_SECTIONS } from '../data/editorial';
import { COMPANY_INFO } from '../data/navigation';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function CustomerAssistance({ onOpenConsultation }) {
  const { customerAssistance } = EDITORIAL_SECTIONS;
  const { pathname } = useLocation();
  const revealText = useScrollReveal(0.05);
  const revealImg = useScrollReveal(0.12);

  const isOnContactPage = pathname === '/contact' && Boolean(onOpenConsultation);

  return (
    <section
      id="customer-assistance"
      className="bg-[#F6F5F0] border-b border-[#D8D5CC]"
    >
      <div className="atelier-container py-16 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <motion.div {...revealImg} className="lg:col-span-6">
            <div className="aspect-[4/3] lg:aspect-[5/4] overflow-hidden bg-[#EFEEE8]">
              <img
                src={customerAssistance.image}
                alt={customerAssistance.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>

          <motion.div {...revealText} className="lg:col-span-6 lg:pl-8">
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#77766F] mb-3.5">
              {customerAssistance.eyebrow}
            </p>
            <h2 className="font-editorial text-[34px] sm:text-[40px] lg:text-[44px] leading-[1.12] text-[#050B1B] mb-5">
              {customerAssistance.title}
            </h2>
            <p className="text-[15px] leading-[1.72] text-[#77766F] mb-6 max-w-md">
              {customerAssistance.description}
            </p>

            <div className="space-y-1.5 text-[13.5px] text-[#050B1B] mb-8 pb-6 border-b border-[#D8D5CC] max-w-md">
              <p className="font-medium">{COMPANY_INFO.company}</p>
              <p className="text-[#77766F]">{COMPANY_INFO.address}</p>
              <p className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="underline underline-offset-4 hover:opacity-75"
                >
                  {COMPANY_INFO.phone}
                </a>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="underline underline-offset-4 hover:opacity-75"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
            </div>

            {isOnContactPage ? (
              <button
                type="button"
                onClick={onOpenConsultation}
                className="atelier-btn"
              >
                <span>{customerAssistance.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
              </button>
            ) : (
              <Link to={customerAssistance.ctaTo} className="atelier-btn">
                <span>{customerAssistance.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
              </Link>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
