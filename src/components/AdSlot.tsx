import React from 'react';

export type AdSlotVariant =
  | 'leaderboard-728x90'
  | 'sidebar-300x250'
  | 'native-in-content'
  | 'mobile-sticky-320x50';

interface AdSlotProps {
  variant: AdSlotVariant;
  className?: string;
}

/**
 * Adsterra-Ready Reserved Ad Slot Placeholder
 * ---------------------------------------------------------------------------
 * Strictly placeholder-only markup: no invented publisher IDs, zone keys, or
 * external ad scripts are embedded here. Replace the inner placeholder div
 * with your verified Adsterra async snippet or React lazy-loader when deploying.
 *
 * Compliance guarantees built into this component:
 * 1. Explicit "Advertisement" disclosure label above every slot.
 * 2. Fixed minimum heights matching standard IAB / Adsterra sizes to prevent CLS.
 * 3. Minimum 24px (my-6) vertical clearance from interactive inputs & buttons.
 * 4. No popunders, no social bars, and no deceptive close/download buttons.
 */
export const AdSlot: React.FC<AdSlotProps> = ({variant, className = ''}) => {
  if (variant === 'leaderboard-728x90') {
    return (
      <aside
        aria-label="Advertisement slot 728 by 90"
        className={`no-print hidden md:flex flex-col items-center justify-center my-6 ${className}`}
      >
        <span className="text-[11px] font-medium tracking-wide text-slate-400 mb-1.5 select-none">
          Advertisement
        </span>
        {/* ADSTERRA_728x90_LEADERBOARD_SLOT: Insert verified 728x90 banner container/script here */}
        <div
          data-ad-slot="adsterra-728x90-leaderboard"
          className="w-full max-w-[728px] min-h-[90px] rounded-lg border border-dashed border-slate-300 bg-slate-100/80 flex items-center justify-center px-4 text-center"
        >
          <span className="text-xs text-slate-500 font-medium">
            Reserved Ad Slot · 728 × 90 Leaderboard
          </span>
        </div>
      </aside>
    );
  }

  if (variant === 'sidebar-300x250') {
    return (
      <aside
        aria-label="Advertisement slot 300 by 250"
        className={`no-print flex flex-col items-center my-6 ${className}`}
      >
        <span className="text-[11px] font-medium tracking-wide text-slate-400 mb-1.5 select-none">
          Advertisement
        </span>
        {/* ADSTERRA_300x250_SIDEBAR_SLOT: Insert verified 300x250 medium rectangle script here */}
        <div
          data-ad-slot="adsterra-300x250-sidebar"
          className="w-full max-w-[300px] min-h-[250px] rounded-lg border border-dashed border-slate-300 bg-slate-100/80 flex flex-col items-center justify-center px-4 text-center"
        >
          <span className="text-xs text-slate-500 font-medium">
            Reserved Ad Slot · 300 × 250 Rectangle
          </span>
        </div>
      </aside>
    );
  }

  if (variant === 'native-in-content') {
    return (
      <aside
        aria-label="Advertisement native in-content slot"
        className={`no-print my-8 flex flex-col items-center ${className}`}
      >
        <span className="text-[11px] font-medium tracking-wide text-slate-400 mb-1.5 select-none">
          Advertisement
        </span>
        {/* ADSTERRA_NATIVE_BANNER_SLOT: Insert verified Native Banner container & async script here */}
        <div
          data-ad-slot="adsterra-native-in-content"
          className="w-full min-h-[120px] rounded-xl border border-dashed border-slate-300 bg-slate-100/70 flex items-center justify-center px-6 py-4 text-center"
        >
          <span className="text-xs text-slate-500 font-medium">
            Reserved Ad Slot · Native In-Content Banner
          </span>
        </div>
      </aside>
    );
  }

  // mobile-sticky-320x50: Kept strictly <= 15% of mobile viewport height and zero deceptive close buttons
  return (
    <aside
      aria-label="Mobile advertisement slot 320 by 50"
      className={`no-print md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-sm border-t border-slate-200 px-3 pt-1 pb-1.5 flex flex-col items-center shadow-sm ${className}`}
    >
      <span className="text-[10px] leading-none font-medium text-slate-400 mb-1 select-none">
        Advertisement
      </span>
      {/* ADSTERRA_320x50_MOBILE_STICKY_SLOT: Insert verified 320x50 mobile banner script here */}
      <div
        data-ad-slot="adsterra-320x50-mobile-sticky"
        className="w-full max-w-[320px] min-h-[50px] rounded border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center text-center"
      >
        <span className="text-[11px] text-slate-500 font-medium">
          Reserved Ad Slot · 320 × 50 Mobile
        </span>
      </div>
    </aside>
  );
};
