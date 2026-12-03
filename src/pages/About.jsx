import Benefits from '../components/Benefits';
import EditorialBanner from '../components/EditorialBanner';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { EDITORIAL_SECTIONS } from '../data/editorial';
import DesignObjects from '../sections/DesignObjects';
import FullWidthEditorial from '../sections/FullWidthEditorial';

export default function About() {
  const { featuredBanner } = EDITORIAL_SECTIONS;

  return (
    <PageLayout>
      <PageHeader
        eyebrow="About Us"
        title="Experience That Runs Deep."
        description="Since 1936, Contoocook Artesian Well Company has helped New Hampshire families and businesses access dependable water."
        ctaLabel="Explore Services"
        ctaTo="/services"
        image={featuredBanner.image}
        imageAlt={featuredBanner.imageAlt}
      />

      <EditorialBanner
        eyebrow="Our Heritage"
        title="Serving Southern and Central New Hampshire Since 1936"
        description="Holding State of New Hampshire Water Well License #1, Contoocook Artesian Well Company combines decades of field experience with dependable well construction and seven-day pump service."
        ctaLabel="Contact Us"
        ctaTo="/contact"
        image="/images/contoocook-company.jpg"
        imageAlt="Historic water well drilling plant"
        reverse={true}
        bgClass="bg-[#EFEEE8]"
      />

      <FullWidthEditorial />

      <DesignObjects />

      <Benefits />
    </PageLayout>
  );
}
