import Benefits from '../components/Benefits';
import EditorialBanner from '../components/EditorialBanner';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import ProductGrid from '../components/ProductGrid';
import SectionHeading from '../components/SectionHeading';
import { NOTABLE_PRODUCTS } from '../data/products';

export default function WellDrilling() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="01 · Well Drilling"
        title="Well Drilling"
        description="Professional artesian water well drilling throughout southern and central New Hampshire since 1936."
        ctaLabel="Request Service"
        ctaTo="/contact"
        image="/images/drilling-rig.jpg"
        imageAlt="Drilling specialist operating a water well borehole rig"
      />

      <EditorialBanner
        eyebrow="NH Water Well License #1"
        title="Artesian Well Construction"
        description="Using specialized rotary drilling equipment, larger-sized well methods, and careful construction practices, we help establish a dependable water source for homes and businesses."
        ctaLabel="Explore Resources"
        ctaTo="/resources"
        image="/images/water-well-drilling.jpg"
        imageAlt="Water well drilling rig positioned on property"
        reverse={true}
        bgClass="bg-[#EFEEE8]"
      />

      <section className="bg-[#F6F5F0] border-b border-[#D8D5CC]">
        <div className="atelier-container py-16 md:py-24">
          <div className="mb-12">
            <SectionHeading
              eyebrow="Related Capabilities"
              title="Complete Well Infrastructure"
              description="From initial drilling to pressure systems and water quality testing."
            />
          </div>
          <ProductGrid products={NOTABLE_PRODUCTS.slice(0, 3)} columns={3} />
        </div>
      </section>

      <Benefits />
    </PageLayout>
  );
}
