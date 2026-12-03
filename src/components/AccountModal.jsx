import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';
import { COMPANY_INFO } from '../data/navigation';

export default function AccountModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Well Drilling');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !name.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setPhone('');
      setEmail('');
      setNotes('');
      onClose();
    }, 2400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#050B1B]/45 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[480px] bg-[#F6F5F0] border border-[#D8D5CC] p-8 sm:p-10 relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-6 right-6 p-1.5 text-[#77766F] hover:text-[#050B1B] cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.4} />
            </button>

            <p className="text-[11px] uppercase tracking-[0.14em] text-[#77766F] mb-2">
              {COMPANY_INFO.company}
            </p>
            <h2 className="font-editorial text-[30px] text-[#050B1B] leading-tight mb-3">
              Request Service
            </h2>
            <p className="text-[13.5px] text-[#77766F] leading-relaxed mb-7">
              Share your location and water system needs, or call{' '}
              <a
                href={COMPANY_INFO.phoneHref}
                className="text-[#050B1B] underline underline-offset-4"
              >
                {COMPANY_INFO.phone}
              </a>{' '}
              for seven-day pump service.
            </p>

            {submitted ? (
              <div className="py-8 border-t border-[#D8D5CC] text-[14px] text-[#050B1B]">
                Thank you. For immediate dispatch or estimates, please call{' '}
                {COMPANY_INFO.phone} or email {COMPANY_INFO.email}.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] text-[#77766F] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border-b border-[#050B1B]/30 bg-transparent py-2 text-[14px] focus:outline-none focus:border-[#050B1B]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.12em] text-[#77766F] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="603-555-0140"
                      className="w-full border-b border-[#050B1B]/30 bg-transparent py-2 text-[14px] focus:outline-none focus:border-[#050B1B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.12em] text-[#77766F] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full border-b border-[#050B1B]/30 bg-transparent py-2 text-[14px] focus:outline-none focus:border-[#050B1B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] text-[#77766F] mb-1.5">
                    Service Required
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full border-b border-[#050B1B]/30 bg-transparent py-2 text-[14px] focus:outline-none focus:border-[#050B1B]"
                  >
                    <option value="Well Drilling">Well Drilling</option>
                    <option value="Pump Services">Pump Services</option>
                    <option value="Water Testing & Filtration">
                      Water Testing & Filtration
                    </option>
                    <option value="Hydrofracturing">Hydrofracturing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] text-[#77766F] mb-1.5">
                    Property Location & Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Town in New Hampshire and brief description of your service need…"
                    className="w-full border border-[#D8D5CC] bg-[#EFEEE8]/50 p-3 text-[13.5px] focus:outline-none focus:border-[#050B1B]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#050B1B] text-[#F6F5F0] hover:opacity-90 transition-opacity text-[13px] tracking-[0.03em] cursor-pointer"
                >
                  Request Service
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
