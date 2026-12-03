import ProductGrid from '../components/ProductGrid';
import SectionHeading from '../components/SectionHeading';
import { EDITORIAL_SECTIONS } from '../data/editorial';
import { FEATURED_COLLECTION_PRODUCTS } from '../data/products';

export default function FeaturedCollection() {
  const { featuredCollection } = EDITORIAL_SECTIONS;

  return (
    <section
      id="featured-collection"
      className="bg-[#F6F5F0] border-b border-[#D8D5CC]"
    >
      <div className="atelier-container py-16 md:py-24 lg:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            eyebrow={featuredCollection.eyebrow}
            title={featuredCollection.title}
            description={featuredCollection.description}
          />
          <p className="text-[12px] uppercase tracking-[0.14em] text-[#77766F] shrink-0">
            04 Services
          </p>
        </div>

        <ProductGrid products={FEATURED_COLLECTION_PRODUCTS} columns={4} />
      </div>
    </section>
  );
}
