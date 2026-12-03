import EditorialBanner from '../components/EditorialBanner';
import { EDITORIAL_SECTIONS } from '../data/editorial';

export default function DesignObjects() {
  const { designObjects } = EDITORIAL_SECTIONS;

  return (
    <section id="design-objects">
      <EditorialBanner
        eyebrow={designObjects.eyebrow}
        title={designObjects.title}
        description={designObjects.description}
        ctaLabel={designObjects.ctaLabel}
        ctaTo={designObjects.ctaTo}
        image={designObjects.image}
        imageAlt={designObjects.imageAlt}
        reverse={false}
        bgClass="bg-[#EFEEE8]"
        aspectClass="aspect-[4/3]"
      />
    </section>
  );
}
