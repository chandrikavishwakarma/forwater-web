import EditorialBanner from '../components/EditorialBanner';
import { EDITORIAL_SECTIONS } from '../data/editorial';

export default function FeaturedEditorial() {
  const { featuredBanner } = EDITORIAL_SECTIONS;

  return (
    <section id="featured-editorial">
      <EditorialBanner
        eyebrow={featuredBanner.eyebrow}
        title={featuredBanner.title}
        description={featuredBanner.description}
        ctaLabel={featuredBanner.ctaLabel}
        ctaTo={featuredBanner.ctaTo}
        image={featuredBanner.image}
        imageAlt={featuredBanner.imageAlt}
        reverse={false}
        bgClass="bg-[#EFEEE8]"
        aspectClass="aspect-[4/3]"
      />
    </section>
  );
}
