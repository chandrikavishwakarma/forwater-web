import Benefits from '../components/Benefits';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import IncenseCollection from '../sections/IncenseCollection';
import LifestyleCollection from '../sections/LifestyleCollection';

export default function PumpServices() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="02 · Pump Services"
        title="Pump Services"
        description="Installation, replacement, and service for dependable residential water pump systems."
        ctaLabel="Request Service"
        ctaTo="/contact"
        image="/images/submersible-pump.jpg"
        imageAlt="Technician servicing a submersible water pump system"
      />

      <IncenseCollection />

      <LifestyleCollection />

      <Benefits />
    </PageLayout>
  );
}

