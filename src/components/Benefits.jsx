import { motion } from 'framer-motion';
import { Award, Clock, ShieldCheck } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const BENEFITS = [
  {
    id: 'since-1936',
    icon: Award,
    title: 'Trusted Since 1936',
    description:
      'Serving southern and central New Hampshire with dependable water well solutions.',
  },
  {
    id: 'license-one',
    icon: ShieldCheck,
    title: 'Water Well License #1',
    description:
      'State of New Hampshire Water Well License #1 with experienced drilling professionals.',
  },
  {
    id: 'seven-day-service',
    icon: Clock,
    title: 'Seven-Day Pump Service',
    description:
      'Responsive well pump troubleshooting and repair available seven days a week.',
  },
];

export default function Benefits() {
  const reveal = useScrollReveal();

  return (
    <section
      id="benefits"
      className="bg-[#EFEEE8] border-t border-b border-[#D8D5CC]"
    >
      <div className="atelier-container py-14 md:py-20">
        <motion.div
          {...reveal}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 md:divide-x md:divide-[#D8D5CC]"
        >
          {BENEFITS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`flex flex-col items-start ${
                  index === 0
                    ? 'md:pr-10'
                    : index === 1
                    ? 'md:px-10'
                    : 'md:pl-10'
                }`}
              >
                <Icon
                  className="w-5 h-5 text-[#050B1B] mb-4"
                  strokeWidth={1.25}
                />
                <h3 className="font-editorial text-[22px] text-[#050B1B] mb-2">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-[1.65] text-[#77766F] max-w-xs">
                  {item.description}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
