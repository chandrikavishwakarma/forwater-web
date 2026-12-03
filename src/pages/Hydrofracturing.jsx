import Benefits from '../components/Benefits';
import EditorialBanner from '../components/EditorialBanner';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import FullWidthEditorial from '../sections/FullWidthEditorial';

export default function Hydrofracturing() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="04 · Well Development"
        title="Hydrofracturing"
        description="Well development solutions that can help improve water yield in suitable wells."
        ctaLabel="Request Service"
        ctaTo="/contact"
        image="/images/hydrofracturing.jpg"
        imageAlt="High-pressure water pump and pressure vessel installation"
      />

      <EditorialBanner
        eyebrow="Bedrock Well Assessment"
        title="Evaluating Existing Well Production"
        description="When a new or existing bedrock well delivers lower yield than desired, our team assesses site and well conditions before recommending whether hydrofracturing is appropriate."
        ctaLabel="Call 603-428-6060"
        ctaHref="tel:6034286060"
        image="/images/well-pressure-vessel.jpg"
        imageAlt="Water well pressure tank and control valves"
        reverse={true}
        bgClass="bg-[#EFEEE8]"
      />

      <FullWidthEditorial />

      <Benefits />
    </PageLayout>
  );
}

