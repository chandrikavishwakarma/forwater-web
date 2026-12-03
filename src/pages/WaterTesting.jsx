import Benefits from '../components/Benefits';
import EditorialBanner from '../components/EditorialBanner';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import RelatedProducts from '../sections/RelatedProducts';

export default function WaterTesting() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="03 · Water Quality"
        title="Water Testing & Filtration"
        description="Water testing and customized filtration solutions to help address common water quality concerns."
        ctaLabel="Request Service"
        ctaTo="/contact"
        image="/images/water-filtration.jpg"
        imageAlt="Multi-stage residential water filtration equipment"
      />

      <EditorialBanner
        eyebrow="Testing-Guided Treatment"
        title="Clear Information Before Filtration"
        description="Naturally occurring minerals and groundwater conditions vary across New Hampshire. Water testing helps determine the appropriate filtration or softening solution for your property."
        ctaLabel="Contact Us"
        ctaTo="/contact"
        image="/images/water-testing.jpg"
        imageAlt="Laboratory equipment for water quality analysis"
        reverse={true}
        bgClass="bg-[#EFEEE8]"
      />

      <RelatedProducts />

      <Benefits />
    </PageLayout>
  );
}

