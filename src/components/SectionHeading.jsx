import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const reveal = useScrollReveal();

  return (
    <motion.div
      {...reveal}
      className={`${align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-xl'
        } ${className}`}
    >
      {eyebrow && (
        <p className="text-[11px] uppercase tracking-[0.15em] text-[#77766F] mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-editorial text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.15] text-[#050B1B] mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-[14.5px] sm:text-[15px] leading-[1.7] text-[#77766F]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
