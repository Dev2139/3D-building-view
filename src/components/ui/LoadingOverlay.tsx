import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2 } from 'lucide-react';
import { getPropertyById } from '../../data/properties';
import { useApartmentStore } from '../../store/useApartmentStore';

export const LoadingOverlay: React.FC = () => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const isSwitchingProperty = useApartmentStore((s) => s.isSwitchingProperty);
  const [initialBoot, setInitialBoot] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setInitialBoot(false), 750);
    return () => clearTimeout(timer);
  }, []);

  const property = getPropertyById(activePropertyId);
  const visible = initialBoot || isSwitchingProperty;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-stone-100/95 backdrop-blur-sm"
        >
          <div className="flex flex-col items-center gap-4 text-center px-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-900 text-amber-300 shadow-lg">
              <Building2 className="h-7 w-7 animate-pulse" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-semibold tracking-wide text-stone-900">
                DEVDHARA TECHNOLOGIES
              </h1>
              <p className="mt-1 text-xs font-medium tracking-wider text-stone-500 uppercase">
                Loading {property.blockLabel} 3D Residence • devdhar.in
              </p>
            </div>
            <div className="h-1 w-40 overflow-hidden rounded-full bg-stone-200">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 0.9, ease: 'easeInOut' }}
                className="h-full w-1/2 rounded-full bg-stone-900"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
