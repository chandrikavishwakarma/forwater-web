import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PageHeader({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaTo,
  image,
  imageAlt,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#F6F5F0] border-b border-[#D8D5CC]">
      <div className="atelier-container py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pr-6 order-2 lg:order-1"
          >
            {eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#77766F] mb-4">
                {eyebrow}
              </p>
            )}
            <h1 className="font-editorial text-[42px] sm:text-[50px] xl:text-[58px] leading-[1.06] text-[#050B1B] mb-5">
              {title}
            </h1>
            {description && (
              <p className="text-[15px] sm:text-[15.5px] leading-[1.72] text-[#050B1B]/85 max-w-lg mb-8">
                {description}
              </p>
            )}
            {ctaLabel && ctaTo && (
              <Link to={ctaTo} className="atelier-btn">
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
              </Link>
            )}
          </motion.div>

          {image && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 order-1 lg:order-2"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFEEE8]">
                <img
                  src={image}
                  alt={imageAlt || title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

