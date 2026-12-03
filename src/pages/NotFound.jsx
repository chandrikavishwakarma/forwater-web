import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';

export default function NotFound() {
  return (
    <PageLayout>
      <section className="bg-[#F6F5F0] border-b border-[#D8D5CC]">
        <div className="atelier-container py-24 md:py-32 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#77766F] mb-4">
            404 · Page Not Found
          </p>
          <h1 className="font-editorial text-[42px] sm:text-[52px] leading-[1.08] text-[#050B1B] mb-5">
            The requested page could not be located.
          </h1>
          <p className="text-[15px] leading-[1.72] text-[#77766F] mb-9">
            Return to the ForWater homepage, browse our water well services, or
            contact our Henniker office directly at 603-428-6060.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/" className="atelier-btn">
              <span>Return Home</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
            </Link>
            <Link to="/services" className="atelier-btn">
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

