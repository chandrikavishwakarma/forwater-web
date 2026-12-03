import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ProductCard({ product, index = 0 }) {
  const reveal = useScrollReveal(index * 0.06);
  const destination = product.to || '/services';

  return (
    <motion.article
      {...reveal}
      className="group flex flex-col justify-between bg-[#EFEEE8]/45 border border-[#D8D5CC]/65 hover:border-[#050B1B]/35 transition-colors duration-300"
    >
      <div>
        {/* Service Image */}
        <Link
          to={destination}
          className="block relative aspect-[3/4] overflow-hidden bg-[#EFEEE8]"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center editorial-image-zoom"
          />
          {product.badge && (
            <span className="absolute top-3.5 left-3.5 px-2.5 py-1 bg-[#F6F5F0]/90 text-[10.5px] uppercase tracking-[0.12em] text-[#050B1B] border border-[#D8D5CC]/80">
              {product.badge}
            </span>
          )}
        </Link>

        {/* Service Details */}
        <div className="px-5 pt-5 pb-4">
          <h3 className="font-editorial text-[22px] leading-[1.2] text-[#050B1B] mb-1.5">
            <Link to={destination} className="hover:opacity-75 transition-opacity">
              {product.name}
            </Link>
          </h3>
          <p className="text-[13px] leading-[1.55] text-[#77766F] mb-3 min-h-[40px]">
            {product.description}
          </p>
          <p className="text-[12px] text-[#050B1B]/80 tracking-[0.01em] border-t border-[#D8D5CC]/70 pt-3">
            {product.notes}
          </p>
        </div>
      </div>

      {/* Scope & Navigation Button */}
      <div className="px-5 pb-5 pt-2">
        <div className="flex items-center justify-between text-[12.5px] text-[#77766F] mb-3.5">
          <span>{product.size}</span>
          <span className="text-[#050B1B] font-medium">
            {product.category}
          </span>
        </div>

        <Link
          to={destination}
          className="w-full py-3 px-4 border border-[#050B1B]/25 text-[#050B1B] hover:bg-[#050B1B] hover:text-[#F6F5F0] hover:border-[#050B1B] text-[12.5px] tracking-[0.03em] flex items-center justify-between transition-colors duration-250"
        >
          <span>{product.ctaLabel || `Explore ${product.name}`}</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
        </Link>
      </div>
    </motion.article>
  );
}
