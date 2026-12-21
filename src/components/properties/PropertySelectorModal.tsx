import React from 'react';
import { ArrowLeftRight, Bath, BedDouble, Check, Maximize } from 'lucide-react';
import { PROPERTIES } from '../../data/properties';
import { useApartmentStore } from '../../store/useApartmentStore';
import { ResponsiveModal } from '../ui/ResponsiveModal';

export const PropertySelectorModal: React.FC = () => {
  const isOpen = useApartmentStore((s) => s.propertyPickerOpen);
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const setPropertyPickerOpen = useApartmentStore((s) => s.setPropertyPickerOpen);
  const switchProperty = useApartmentStore((s) => s.switchProperty);
  const setCompareOpen = useApartmentStore((s) => s.setCompareOpen);

  return (
    <ResponsiveModal
      isOpen={isOpen}
      title="Select Residence"
      subtitle="Switch between architectural floor plans without reloading"
      onClose={() => setPropertyPickerOpen(false)}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {PROPERTIES.map((prop) => {
            const isActive = prop.id === activePropertyId;
            return (
              <div
                key={prop.id}
                className={`flex flex-col overflow-hidden rounded-2xl border transition ${
                  isActive
                    ? 'border-amber-500 bg-amber-50/40 ring-2 ring-amber-200'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                <div className="relative h-40 w-full overflow-hidden bg-stone-100 p-2">
                  <img
                    src={prop.referenceImage}
                    alt={`${prop.name} Floor Plan Preview`}
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-stone-900/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-amber-300">
                    {prop.blockLabel}
                  </span>
                  {isActive && (
                    <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-amber-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                      <Check className="h-3 w-3" /> Active
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-3.5">
                  <h3 className="font-display text-base font-semibold text-stone-900 leading-snug">
                    {prop.name}
                  </h3>
                  <p className="mt-1 text-xs text-stone-500 line-clamp-2">
                    {prop.tagline}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-medium text-stone-700">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2 py-1">
                      <BedDouble className="h-3.5 w-3.5 text-amber-600" />
                      {prop.bedrooms} Beds
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2 py-1">
                      <Bath className="h-3.5 w-3.5 text-amber-600" />
                      {prop.bathrooms} Baths
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2 py-1">
                      <Maximize className="h-3.5 w-3.5 text-amber-600" />
                      ≈ {prop.approximateAreaSqFt} sq ft
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => switchProperty(prop.id)}
                    className={`mt-3.5 flex min-h-[42px] w-full items-center justify-center rounded-xl text-xs font-semibold transition ${
                      isActive
                        ? 'bg-amber-600 text-white hover:bg-amber-700'
                        : 'bg-stone-900 text-white hover:bg-stone-800'
                    }`}
                  >
                    {isActive ? 'Currently Viewing' : 'View Apartment'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5">
          <p className="text-[11px] text-stone-500">
            Compare room layouts, bedrooms, balconies, and floor plans side by side.
          </p>
          <button
            type="button"
            onClick={() => {
              setPropertyPickerOpen(false);
              setCompareOpen(true);
            }}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 text-xs font-semibold text-stone-800 transition hover:bg-stone-100"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-amber-600" />
            <span>Compare</span>
          </button>
        </div>
      </div>
    </ResponsiveModal>
  );
};
