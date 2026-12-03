import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import { RECOMMENDED_READING } from '../data/editorial';
import { COMPANY_INFO } from '../data/navigation';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function RecommendedReading() {
  const [activeArticle, setActiveArticle] = useState(null);
  const { pathname } = useLocation();
  const reveal = useScrollReveal();

  return (
    <section
      id="recommended-reading"
      className="bg-[#F6F5F0]"
    >
      <div className="atelier-container py-16 md:py-24 lg:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            eyebrow="Resources"
            title="Water Well Resources"
            description="Practical guidance for New Hampshire homeowners on pressure issues, pump health, well types, and site preparation."
          />

          {pathname !== '/resources' && (
            <Link to="/resources" className="atelier-btn shrink-0">
              <span>Explore Resources</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
            </Link>
          )}
        </div>

        <motion.div
          {...reveal}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {RECOMMENDED_READING.map((article) => (
            <article key={article.id} className="group flex flex-col justify-between">
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#EFEEE8] mb-5">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center editorial-image-zoom"
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.13em] text-[#77766F] mb-2.5">
                  <span>{article.category}</span>
                  <span>{article.duration}</span>
                </div>

                <h3 className="font-editorial text-[24px] leading-[1.22] text-[#050B1B] mb-3">
                  {article.title}
                </h3>

                <p className="text-[13.5px] leading-[1.65] text-[#77766F] mb-5">
                  {article.excerpt}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(article)}
                className="inline-flex items-center gap-2 text-[13px] text-[#050B1B] pt-3 border-t border-[#D8D5CC] hover:text-[#77766F] transition-colors w-full justify-between cursor-pointer"
              >
                <span>Read guide</span>
                <ArrowRight
                  className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                  strokeWidth={1.4}
                />
              </button>
            </article>
          ))}
        </motion.div>
      </div>

      {/* Resource Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-50 bg-[#050B1B]/45 flex items-center justify-center p-4"
          >
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F6F5F0] border border-[#D8D5CC] max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-10 relative"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close guide"
                className="absolute top-6 right-6 p-1.5 text-[#77766F] hover:text-[#050B1B] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>

              <p className="text-[11px] uppercase tracking-[0.14em] text-[#77766F] mb-2">
                {activeArticle.category}
              </p>
              <h3 className="font-editorial text-[30px] sm:text-[34px] leading-[1.15] text-[#050B1B] mb-6 pr-8">
                {activeArticle.title}
              </h3>

              <div className="aspect-[16/10] bg-[#EFEEE8] overflow-hidden mb-6">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4 text-[14.5px] leading-[1.78] text-[#050B1B]/85">
                <p>{activeArticle.excerpt}</p>
                <p>
                  For system-specific evaluation or pump troubleshooting in
                  southern and central New Hampshire, contact{' '}
                  {COMPANY_INFO.company} at{' '}
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="underline underline-offset-4 font-medium"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                  .
                </p>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
