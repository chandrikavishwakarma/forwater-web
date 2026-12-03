import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/useCart';
import { COMPANY_INFO } from '../data/navigation';

export default function BagDrawer() {
  const { items, isBagOpen, setIsBagOpen, removeItem, clearBag, totalCount } =
    useCart();
  const [submitted, setSubmitted] = useState(false);

  const handleRequestAll = () => {
    setSubmitted(true);
    setTimeout(() => {
      clearBag();
      setSubmitted(false);
      setIsBagOpen(false);
    }, 2400);
  };

  return (
    <AnimatePresence>
      {isBagOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setIsBagOpen(false)}
          className="fixed inset-0 z-50 bg-[#050B1B]/40 backdrop-blur-[1px] flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Service Request List"
            className="w-full max-w-[440px] h-full bg-[#F6F5F0] text-[#050B1B] flex flex-col border-l border-[#D8D5CC]"
          >
            <div className="px-6 sm:px-8 h-[72px] border-b border-[#D8D5CC] flex items-center justify-between">
              <div>
                <h2 className="font-editorial text-[24px] leading-none">
                  Service Request
                </h2>
                <p className="text-[12px] text-[#77766F] mt-1">
                  {totalCount} {totalCount === 1 ? 'service' : 'services'} selected
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsBagOpen(false)}
                aria-label="Close service drawer"
                className="p-2 -mr-2 text-[#050B1B] hover:text-[#77766F] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
              {submitted ? (
                <div className="py-16 text-center space-y-3">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#77766F]">
                    Request Prepared
                  </p>
                  <h3 className="font-editorial text-[28px] text-[#050B1B]">
                    Thank you for contacting ForWater
                  </h3>
                  <p className="text-[13.5px] text-[#77766F] max-w-xs mx-auto leading-relaxed">
                    Please call {COMPANY_INFO.phone} or email{' '}
                    {COMPANY_INFO.email} for immediate scheduling.
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="py-20 text-center space-y-4">
                  <p className="font-editorial text-[24px] text-[#050B1B]">
                    No services selected yet
                  </p>
                  <p className="text-[13px] text-[#77766F] max-w-xs mx-auto">
                    Select Well Drilling, Pump Services, Water Testing &
                    Filtration, or Hydrofracturing to request an estimate.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#D8D5CC]">
                  {items.map((item) => (
                    <li key={item.id} className="py-5 flex gap-4">
                      <div className="w-20 h-24 bg-[#EFEEE8] shrink-0 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-editorial text-[19px] leading-snug text-[#050B1B]">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#77766F] hover:text-[#050B1B] p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.4} />
                            </button>
                          </div>
                          <p className="text-[12px] text-[#77766F] mt-0.5">
                            {item.category}
                          </p>
                        </div>
                        <p className="text-[12px] text-[#77766F] mt-2">
                          {item.size}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && !submitted && (
              <div className="px-6 sm:px-8 py-6 border-t border-[#D8D5CC] bg-[#EFEEE8]/65 space-y-4">
                <div className="flex items-center justify-between text-[13px] text-[#77766F]">
                  <span>Contoocook Artesian Well Company</span>
                  <span>{COMPANY_INFO.phone}</span>
                </div>
                <button
                  type="button"
                  onClick={handleRequestAll}
                  className="w-full py-3.5 px-5 bg-[#050B1B] text-[#F6F5F0] hover:opacity-90 transition-opacity text-[13px] tracking-[0.03em] flex items-center justify-between cursor-pointer"
                >
                  <span>Continue to Request</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
