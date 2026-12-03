import Benefits from '../components/Benefits';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import LifestyleCollection from '../sections/LifestyleCollection';
import RecommendedReading from '../sections/RecommendedReading';

export default function Resources() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="Resources"
        title="Water Well Resources"
        description="Practical guidance for New Hampshire homeowners on water pressure, submersible pumps, artesian vs. dug wells, and drill site preparation."
        ctaLabel="Request Service"
        ctaTo="/contact"
        image="/images/water-pressure-tank.jpg"
        imageAlt="Well pressure manifold and gauge"
      />

      <RecommendedReading />

      <LifestyleCollection />

      <Benefits />
    </PageLayout>
  );
}

