import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function EditorialBanner({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  onCtaClick,
  image,
  imageAlt,
  reverse = false,
  bgClass = 'bg-[#F6F5F0]',
  aspectClass = 'aspect-[4/3]',
}) {
  const revealText = useScrollReveal(0.05);
  const revealImg = useScrollReveal(0.12);

  return (
    <div className={`${bgClass} border-b border-[#D8D5CC]`}>
      <div className="atelier-container py-16 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Text Column */}
          <motion.div
            {...revealText}
            className={`lg:col-span-5 ${reverse ? 'lg:order-2 lg:pl-6' : 'lg:order-1 lg:pr-6'
              } order-2`}
          >
            {eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#77766F] mb-3.5">
                {eyebrow}
              </p>
            )}
            <h2 className="font-editorial text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.14] text-[#050B1B] mb-5">
              {title}
            </h2>
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.72] text-[#77766F] mb-8 max-w-md">
              {description}
            </p>
            {ctaLabel &&
              (ctaHref ? (
                <a href={ctaHref} className="atelier-btn">
                  <span>{ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onCtaClick}
                  className="atelier-btn"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
                </button>
              ))}
          </motion.div>

          {/* Image Column */}
          <motion.div
            {...revealImg}
            className={`lg:col-span-7 ${reverse ? 'lg:order-1' : 'lg:order-2'
              } order-1`}
          >
            <div className={`${aspectClass} w-full overflow-hidden bg-[#EFEEE8]`}>
              <img
                src={image}
                alt={imageAlt}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
