import React, { useState } from 'react';
import { Bath, BedDouble, SunMedium } from 'lucide-react';
import { PROPERTIES } from '../../data/properties';
import { useApartmentStore } from '../../store/useApartmentStore';
import { ResponsiveModal } from '../ui/ResponsiveModal';

export const PropertyComparisonModal: React.FC = () => {
  const isOpen = useApartmentStore((s) => s.compareOpen);
  const setCompareOpen = useApartmentStore((s) => s.setCompareOpen);
  const switchProperty = useApartmentStore((s) => s.switchProperty);
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);

  const [mobileTab, setMobileTab] = useState<'block-eg' | 'block-cd'>('block-eg');

  const propEG = PROPERTIES[0];
  const propCD = PROPERTIES[1];

  const renderColumn = (prop: typeof propEG) => {
    const isActive = activePropertyId === prop.id;
    return (
      <div className="flex flex-col rounded-2xl border border-stone-200 bg-stone-50/70 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-stone-900 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
            {prop.blockLabel}
          </span>
          <span className="text-[11px] font-medium text-stone-500">
            ≈ {prop.approximateAreaSqFt} sq ft ({prop.approximateAreaSqM} m²)
          </span>
        </div>

        <h3 className="mt-2 font-display text-base font-semibold text-stone-900">
          {prop.name}
        </h3>

        <div className="mt-2.5 h-44 w-full overflow-hidden rounded-xl border border-stone-200 bg-white p-2">
          <img
            src={prop.referenceImage}
            alt={`${prop.name} Floor Plan`}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[11px]">
          <div className="rounded-xl bg-white p-2 border border-stone-200/70">
            <BedDouble className="mx-auto h-4 w-4 text-amber-600" />
            <div className="mt-1 font-semibold text-stone-900">{prop.bedrooms} Beds</div>
          </div>
          <div className="rounded-xl bg-white p-2 border border-stone-200/70">
            <Bath className="mx-auto h-4 w-4 text-amber-600" />
            <div className="mt-1 font-semibold text-stone-900">{prop.bathrooms} Baths</div>
          </div>
          <div className="rounded-xl bg-white p-2 border border-stone-200/70">
            <SunMedium className="mx-auto h-4 w-4 text-amber-600" />
            <div className="mt-1 font-semibold text-stone-900">{prop.balconies} Balcony</div>
          </div>
        </div>

        <div className="mt-3 space-y-1">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">
            Room Schedule (Estimated)
          </div>
          <div className="max-h-40 space-y-1 overflow-y-auto pr-1 text-xs">
            {prop.rooms.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 border border-stone-200/60"
              >
                <span className="font-medium text-stone-800">{r.shortName}</span>
                <span className="text-[11px] text-stone-500">{r.dimensionsLabel}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            switchProperty(prop.id);
            setCompareOpen(false);
          }}
          className={`mt-3.5 min-h-[40px] w-full rounded-xl text-xs font-semibold transition ${
            isActive
              ? 'bg-amber-600 text-white'
              : 'bg-stone-900 text-white hover:bg-stone-800'
          }`}
        >
          {isActive ? 'Currently Active' : `Load ${prop.blockLabel} in 3D`}
        </button>
      </div>
    );
  };

  return (
    <ResponsiveModal
      isOpen={isOpen}
      title="Compare Properties"
      subtitle="Side-by-side floor plan & spatial comparison (dimensions approximate)"
      onClose={() => setCompareOpen(false)}
    >
      {/* Mobile Tab Switcher */}
      <div className="mb-3 grid grid-cols-2 gap-1.5 rounded-xl bg-stone-100 p-1 sm:hidden">
        <button
          type="button"
          onClick={() => setMobileTab('block-eg')}
          className={`min-h-[38px] rounded-lg text-xs font-semibold transition ${
            mobileTab === 'block-eg' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600'
          }`}
        >
          Block E & G (2BHK)
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('block-cd')}
          className={`min-h-[38px] rounded-lg text-xs font-semibold transition ${
            mobileTab === 'block-cd' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600'
          }`}
        >
          Block C & D (3BHK)
        </button>
      </div>

      <div className="sm:hidden">
        {mobileTab === 'block-eg' ? renderColumn(propEG) : renderColumn(propCD)}
      </div>

      {/* Desktop/Tablet Side-by-Side */}
      <div className="hidden grid-cols-2 gap-3.5 sm:grid">
        {renderColumn(propEG)}
        {renderColumn(propCD)}
      </div>
    </ResponsiveModal>
  );
};
