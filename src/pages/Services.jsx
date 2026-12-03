import Benefits from '../components/Benefits';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import ProductGrid from '../components/ProductGrid';
import SectionHeading from '../components/SectionHeading';
import { FEATURED_COLLECTION_PRODUCTS } from '../data/products';
import FullWidthEditorial from '../sections/FullWidthEditorial';
import LifestyleCollection from '../sections/LifestyleCollection';

export default function Services() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="Services Overview"
        title="Water Well & Pump Services"
        description="Professional artesian well drilling, pump systems, water testing, filtration, and hydrofracturing across southern and central New Hampshire."
        ctaLabel="Request Service"
        ctaTo="/contact"
        image="/images/water-well-drilling.jpg"
        imageAlt="Water well drilling rig working on a rural property"
      />

      <section className="bg-[#F6F5F0] border-b border-[#D8D5CC]">
        <div className="atelier-container py-16 md:py-24 lg:py-28">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Select a Service"
              description="Explore each dedicated service page for details on our drilling, pump systems, water treatment, and bedrock yield development."
            />
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#77766F] shrink-0">
              04 Services
            </p>
          </div>

          <ProductGrid products={FEATURED_COLLECTION_PRODUCTS} columns={4} />
        </div>
      </section>

      <FullWidthEditorial />

      <LifestyleCollection />

      <Benefits />
    </PageLayout>
  );
}

