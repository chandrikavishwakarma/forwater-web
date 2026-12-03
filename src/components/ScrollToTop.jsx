import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-30 w-10 h-10 bg-[#F6F5F0] border border-[#050B1B]/25 text-[#050B1B] hover:bg-[#050B1B] hover:text-[#F6F5F0] transition-colors flex items-center justify-center cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" strokeWidth={1.4} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
