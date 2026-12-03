import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EDITORIAL_SECTIONS } from '../data/editorial';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function FullWidthEditorial() {
  const { fullWidthStory } = EDITORIAL_SECTIONS;
  const reveal = useScrollReveal();

  return (
    <section
      id="full-width-story"
      className="relative bg-[#050B1B] text-[#F6F5F0] overflow-hidden border-b border-[#D8D5CC]"
    >
      <div className="relative min-h-[520px] md:min-h-[620px] lg:min-h-[680px] flex items-end">
        <img
          src={fullWidthStory.image}
          alt={fullWidthStory.imageAlt}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#050B1B]/65"
        />

        <div className="relative z-10 atelier-container py-14 md:py-20 lg:py-24">
          <motion.div {...reveal} className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#EFEEE8]/80 mb-3">
              {fullWidthStory.eyebrow}
            </p>
            <h2 className="font-editorial text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.12] text-[#F6F5F0] mb-6">
              {fullWidthStory.title}
            </h2>
            <ul className="space-y-3 text-[15px] text-[#EFEEE8]/95 mb-8">
              {fullWidthStory.points.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <Check className="w-4 h-4 shrink-0 text-[#F6F5F0]" strokeWidth={1.6} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link
              to={fullWidthStory.ctaTo}
              className="atelier-btn atelier-btn-light"
            >
              <span>{fullWidthStory.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
