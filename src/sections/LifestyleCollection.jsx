import EditorialBanner from '../components/EditorialBanner';
import { EDITORIAL_SECTIONS } from '../data/editorial';

export default function LifestyleCollection() {
  const { lifestylePet } = EDITORIAL_SECTIONS;

  return (
    <section id="lifestyle-pet">
      <EditorialBanner
        eyebrow={lifestylePet.eyebrow}
        title={lifestylePet.title}
        description={lifestylePet.description}
        ctaLabel={lifestylePet.ctaLabel}
        ctaHref={lifestylePet.ctaHref}
        image={lifestylePet.image}
        imageAlt={lifestylePet.imageAlt}
        reverse={true}
        bgClass="bg-[#EFEEE8]"
        aspectClass="aspect-[4/3]"
      />
    </section>
  );
}
