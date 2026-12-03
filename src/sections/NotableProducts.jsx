import ProductGrid from '../components/ProductGrid';
import SectionHeading from '../components/SectionHeading';
import { NOTABLE_PRODUCTS } from '../data/products';

export default function NotableProducts({ activeCategory, onClearCategory }) {
  return (
    <section
      id="notable-products"
      className="bg-[#F6F5F0] border-b border-[#D8D5CC]"
    >
      <div className="atelier-container py-16 md:py-24 lg:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            eyebrow="Systems & Equipment"
            title="Complete Water Well Infrastructure"
            description="Engineered well construction, pressure tanks, water testing, and bedrock development tailored for New Hampshire properties."
          />

          {activeCategory && (
            <div className="flex items-center gap-3 text-[12.5px] text-[#77766F]">
              <span>
                Selected category:{' '}
                <strong className="font-normal text-[#050B1B]">
                  {activeCategory}
                </strong>
              </span>
              <button
                type="button"
                onClick={onClearCategory}
                className="underline underline-offset-4 hover:text-[#050B1B] cursor-pointer"
              >
                Reset
              </button>
            </div>
          )}
        </div>

        <ProductGrid products={NOTABLE_PRODUCTS} columns={4} />
      </div>
    </section>
  );
}
