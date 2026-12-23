import { useState } from 'react';
import { ArrowsLeftRight, CheckCircle, MapPin, ShieldCheck, Truck } from '@phosphor-icons/react';
import type { DeepLanguage, LocalVariant } from '../data/lipiData';
import { playKeyClick } from '../lib/synthSfx';

interface LocaliseWipeProps {
  activeLang: DeepLanguage;
  activeVariant: LocalVariant;
}

export function LocaliseWipe({ activeLang, activeVariant }: LocaliseWipeProps) {
  const [split, setSplit] = useState(52);

  const before =
    activeLang.code === 'kn'
      ? {
          heading: 'Checkout',
          deliveryLabel: 'Delivery address',
          name: 'Daniel Brooks',
          initials: 'DB',
          addrLine: '742 Pine Street, Downtown',
          addrCity: 'Austin, TX 78701',
          phone: '+1 415 555 0194',
          upi: 'daniel@bank',
          date: 'By 12/24/2026',
          price: '$1,559.00',
          cta: 'Pay now',
          badge: 'Free delivery',
          status: 'Order placed',
          chip: 'Generic US default',
        }
      : {
          heading: 'Checkout',
          deliveryLabel: 'Delivery address',
          name: 'Daniel Brooks',
          initials: 'DB',
          addrLine: '12 MG Road, Indiranagar',
          addrCity: 'Bengaluru, Karnataka 560001',
          phone: '+1 415 555 0194',
          upi: 'daniel@bank',
          date: 'By 12/24/2026',
          price: '$1,559.00',
          cta: 'Pay now',
          badge: 'Free delivery',
          status: 'Order placed',
          chip: 'Generic default',
        };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 text-sm font-medium text-ink/75">
          <ArrowsLeftRight size={16} weight="bold" aria-hidden="true" />
          Drag to compare
        </p>
        <div className="flex items-center gap-2">
          {[
            { label: 'Before', val: 96 },
            { label: 'Split', val: 50 },
            { label: 'After', val: 4 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                playKeyClick('snap');
                setSplit(preset.val);
              }}
              className="lipi-btn h-9 cursor-pointer rounded-full border-2 border-ink bg-cream px-3.5 text-xs font-semibold text-ink"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border-[3px] border-ink bg-ink shadow-console select-none">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-4 left-4 z-10 rounded-full border-2 border-ink bg-cream px-3 py-0.5 text-xs font-semibold text-ink"
        >
          Before
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-4 right-4 z-10 rounded-full border-2 border-ink bg-lime px-3 py-0.5 text-xs font-semibold text-ink"
        >
          After, {activeLang.name}
        </span>

        {/* Bottom layer: AFTER */}
        <div
          className="console-body relative w-full p-6 pt-12 sm:p-8 sm:pt-12 lg:p-10 lg:pt-12"
          style={{ backgroundColor: activeLang.color, color: activeLang.textOnColor }}
        >
          <div className="mx-auto max-w-[780px] rounded-2xl border-[3px] border-ink bg-cream p-5 text-ink shadow-console-sm sm:p-6">
            <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 border-b-2 border-ink/15 pb-4">
              <div className="flex items-center gap-3">
                <CheckCircle size={22} weight="fill" className="text-mascot-green" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-ink/65 tabular-nums">
                    {activeLang.name}, PIN {activeVariant.address.pin}
                  </p>
                  <p
                    lang={activeLang.code}
                    className={`${activeLang.scriptClass} text-xl font-bold leading-tight text-ink sm:text-2xl`}
                  >
                    {activeLang.labels.checkout}
                  </p>
                </div>
              </div>
              <span
                className="inline-flex h-8 items-center rounded-full border-2 border-ink px-3 text-xs font-semibold"
                style={{ backgroundColor: activeLang.color, color: activeLang.textOnColor }}
              >
                <span lang={activeLang.code} className={`${activeLang.scriptClass} leading-none`}>
                  {activeLang.labels.freeDelivery}
                </span>
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink font-mono text-sm font-semibold"
                    style={{ backgroundColor: activeLang.color, color: activeLang.textOnColor }}
                    aria-hidden="true"
                  >
                    {activeVariant.initials}
                  </span>
                  <div className="min-w-0">
                    <p
                      lang={activeLang.code}
                      className={`${activeLang.scriptClass} text-lg font-bold text-ink`}
                    >
                      {activeVariant.personName}
                    </p>
                    <p className="font-mono text-xs font-medium text-ink/75 tabular-nums">
                      {activeVariant.phone}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border-2 border-ink/20 bg-lime/25 p-4">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-ink/70">
                    <MapPin size={14} weight="bold" aria-hidden="true" />
                    <span lang={activeLang.code} className={activeLang.scriptClass}>
                      {activeLang.labels.deliveryAddress}
                    </span>
                  </p>
                  <p
                    lang={activeLang.code}
                    className={`${activeLang.scriptClass} mt-1 text-base font-bold text-ink`}
                  >
                    {activeVariant.address.line}
                  </p>
                  <p
                    lang={activeLang.code}
                    className={`${activeLang.scriptClass} text-sm text-ink/85`}
                  >
                    {activeVariant.address.area}, {activeVariant.address.city},{' '}
                    {activeVariant.address.state}{' '}
                    <span className="font-mono font-semibold tabular-nums">
                      {activeVariant.address.pin}
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-ink/80">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Truck size={15} weight="bold" aria-hidden="true" />
                    24/12/2026
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <ShieldCheck size={15} weight="bold" aria-hidden="true" />
                    {activeVariant.upi}
                  </span>
                </div>
              </div>

              <div className="flex min-h-[168px] flex-col justify-between gap-4 rounded-xl border-2 border-ink bg-ink p-4 text-cream">
                <div>
                  <p className="text-xs font-medium text-lime">Total (Indian format)</p>
                  <p className="mt-1 font-mono text-3xl font-semibold text-cream tabular-nums">
                    {activeLang.price}
                  </p>
                  <p
                    lang={activeLang.code}
                    className={`${activeLang.scriptClass} mt-1 text-xs text-cream/80`}
                  >
                    {activeLang.labels.orderPlaced}
                  </p>
                </div>

                <div
                  className="rounded-full border-2 border-cream px-4 py-2.5 text-center font-semibold"
                  style={{ backgroundColor: '#C5FF45', color: '#17152A' }}
                >
                  <span lang={activeLang.code} className={activeLang.scriptClass}>
                    {activeLang.labels.payNow}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Top clipped layer: BEFORE */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-violet p-6 pt-12 sm:p-8 sm:pt-12 lg:p-10 lg:pt-12"
          style={{
            clipPath: `inset(0 ${100 - split}% 0 0)`,
          }}
        >
          <div className="mx-auto max-w-[780px] rounded-2xl border-[3px] border-ink bg-cream p-5 text-ink shadow-console-sm sm:p-6">
            <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 border-b-2 border-ink/15 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-ink bg-ink font-mono text-xs font-semibold text-cream">
                  !
                </span>
                <div>
                  <p className="text-xs font-medium text-violet">{before.chip}</p>
                  <p className="text-xl font-bold leading-tight text-ink sm:text-2xl">
                    {before.heading}
                  </p>
                </div>
              </div>
              <span className="inline-flex h-8 items-center rounded-full border-2 border-ink bg-cream px-3 text-xs font-semibold leading-none text-ink">
                {before.badge}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-ink font-mono text-sm font-semibold text-cream">
                    {before.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="text-lg font-bold text-ink">{before.name}</p>
                    <p className="font-mono text-xs font-medium text-ink/75 tabular-nums">
                      {before.phone}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border-2 border-dashed border-ink/40 bg-cream p-4">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-ink/70">
                    <MapPin size={14} weight="bold" />
                    {before.deliveryLabel}
                  </p>
                  <p className="mt-1 text-base font-bold text-ink">{before.addrLine}</p>
                  <p className="text-sm text-ink/80">{before.addrCity}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-ink/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck size={15} weight="bold" />
                    {before.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <ShieldCheck size={15} weight="bold" />
                    {before.upi}
                  </span>
                </div>
              </div>

              <div className="flex min-h-[168px] flex-col justify-between gap-4 rounded-xl border-2 border-ink bg-ink p-4 text-cream">
                <div>
                  <p className="text-xs font-medium text-marigold">Total (US format)</p>
                  <p className="mt-1 font-mono text-3xl font-semibold text-cream tabular-nums">
                    {before.price}
                  </p>
                  <p className="mt-1 text-xs text-cream/80">{before.status}</p>
                </div>

                <div className="rounded-full border-2 border-cream bg-cream px-4 py-2.5 text-center font-semibold text-ink">
                  {before.cta}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vertical divider handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-1 bg-lime shadow-[0_0_0_2px_#17152A]"
          style={{ left: `calc(${split}% - 2px)` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-ink bg-lime text-ink shadow-console-sm">
            <ArrowsLeftRight size={20} weight="bold" />
          </span>
        </div>

        <label htmlFor="localise-wipe-range" className="sr-only">
          Compare generic English checkout with {activeLang.name} localisation
        </label>
        <input
          id="localise-wipe-range"
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label={`Before and after comparison slider (${split}% generic English visible)`}
          className="wipe-input absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}
