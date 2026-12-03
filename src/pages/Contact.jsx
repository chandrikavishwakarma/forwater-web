import { useState } from 'react';
import AccountModal from '../components/AccountModal';
import Benefits from '../components/Benefits';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import CustomerAssistance from '../sections/CustomerAssistance';
import DesignObjects from '../sections/DesignObjects';

export default function Contact() {
  const [consultOpen, setConsultOpen] = useState(false);

  return (
    <PageLayout>
      <PageHeader
        eyebrow="Contact"
        title="Let's Get Your Water Flowing."
        description="Contoocook Artesian Well Company · 524 Weare Road, PO BOX 2036, Henniker, NH 03242 · 603-428-6060 · info@forwater.com"
        ctaLabel="Explore Services"
        ctaTo="/services"
        image="/images/henniker-nh.jpg"
        imageAlt="Historic covered bridge in Henniker, New Hampshire"
      />

      <CustomerAssistance onOpenConsultation={() => setConsultOpen(true)} />

      <DesignObjects />

      <Benefits />

      <AccountModal
        isOpen={consultOpen}
        onClose={() => setConsultOpen(false)}
      />
    </PageLayout>
  );
}

