import { motion } from 'framer-motion';
import ProductGrid from '../components/ProductGrid';
import SectionHeading from '../components/SectionHeading';
import { EDITORIAL_SECTIONS } from '../data/editorial';
import { INCENSE_PRODUCTS } from '../data/products';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function IncenseCollection() {
  const { incenseCollection } = EDITORIAL_SECTIONS;
  const revealImg = useScrollReveal(0.08);

  return (
    <section
      id="incense-collection"
      className="bg-[#F6F5F0] border-b border-[#D8D5CC]"
    >
      <div className="atelier-container py-16 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-14 md:mb-20">
          <motion.div {...revealImg} className="lg:col-span-6">
            <div className="aspect-[4/3] lg:aspect-[5/4] overflow-hidden bg-[#EFEEE8]">
              <img
                src={incenseCollection.image}
                alt={incenseCollection.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>

          <div className="lg:col-span-6 lg:pl-6">
            <SectionHeading
              eyebrow={incenseCollection.eyebrow}
              title={incenseCollection.title}
              description={incenseCollection.description}
            />
            <div className="mt-8 pt-6 border-t border-[#D8D5CC] grid grid-cols-2 gap-6 max-w-md text-[12.5px]">
              <div>
                <p className="uppercase tracking-[0.12em] text-[#77766F] mb-1">
                  Pump Service
                </p>
                <p className="text-[#050B1B]">Seven days a week</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.12em] text-[#77766F] mb-1">
                  State Credential
                </p>
                <p className="text-[#050B1B]">NH Water Well License #1</p>
              </div>
            </div>
          </div>
        </div>

        <ProductGrid products={INCENSE_PRODUCTS} columns={3} />
      </div>
    </section>
  );
}
