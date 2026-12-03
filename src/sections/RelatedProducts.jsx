import ProductGrid from '../components/ProductGrid';
import SectionHeading from '../components/SectionHeading';
import { RELATED_PRODUCTS } from '../data/products';

export default function RelatedProducts() {
  return (
    <section
      id="related-products"
      className="bg-[#F6F5F0] border-b border-[#D8D5CC]"
    >
      <div className="atelier-container py-16 md:py-24 lg:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            eyebrow="Water Quality"
            title="Water Testing & Filtration"
            description="Water testing helps identify mineral or water quality concerns so filtration systems are tailored accurately."
          />
          <p className="text-[12px] uppercase tracking-[0.14em] text-[#77766F] shrink-0">
            03 Solutions
          </p>
        </div>

        <ProductGrid products={RELATED_PRODUCTS} columns={3} />
      </div>
    </section>
  );
}
