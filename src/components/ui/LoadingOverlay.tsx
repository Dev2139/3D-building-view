import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2 } from 'lucide-react';

export const LoadingOverlay: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-stone-100"
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-900 text-amber-300 shadow-lg">
              <Building2 className="h-7 w-7 animate-pulse" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-semibold tracking-wide text-stone-900">
                ATELIER LIVING
              </h1>
              <p className="mt-1 text-xs font-medium tracking-wider text-stone-500 uppercase">
                Constructing Block E & G 3D Residence…
              </p>
            </div>
            <div className="h-1 w-40 overflow-hidden rounded-full bg-stone-200">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.0, ease: 'easeInOut' }}
                className="h-full w-1/2 rounded-full bg-stone-900"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
