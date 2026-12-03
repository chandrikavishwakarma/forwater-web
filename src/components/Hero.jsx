import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EDITORIAL_SECTIONS } from '../data/editorial';

export default function Hero() {
  const { hero } = EDITORIAL_SECTIONS;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="bg-[#F6F5F0] border-b border-[#D8D5CC]"
    >
      <div className="atelier-container py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Text Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:pr-6 order-2 lg:order-1"
          >
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#77766F] mb-4">
              {hero.eyebrow}
            </p>
            <h1 className="font-editorial text-[44px] sm:text-[54px] xl:text-[64px] leading-[1.05] text-[#050B1B] mb-6">
              {hero.title}
            </h1>
            <p className="text-[15px] sm:text-[15.5px] leading-[1.72] text-[#050B1B]/85 max-w-md mb-9">
              {hero.description}
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link to={hero.ctaTo} className="atelier-btn">
                <span>{hero.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
              </Link>
              <Link to={hero.secondaryCtaTo} className="atelier-btn">
                <span>{hero.secondaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
              </Link>
            </div>
          </motion.div>

          {/* Large Atmospheric Photograph */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 order-1 lg:order-2"
          >
            <div className="aspect-[16/10] sm:aspect-[16/10] lg:aspect-[16/11] w-full overflow-hidden bg-[#EFEEE8]">
              <img
                src={hero.image}
                alt={hero.imageAlt}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
