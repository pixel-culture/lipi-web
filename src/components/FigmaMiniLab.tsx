import { useState } from 'react';
import { ArrowUpRight, FigmaLogo, LockKey, Warning } from '@phosphor-icons/react';
import { LipiConsole } from './LipiConsole';
import { LIPI_LINKS, PHRASEBOOK_STATS } from '../data/lipiData';
import { playKeyClick } from '../lib/synthSfx';

type PluginTab = 'map' | 'lib' | 'log';

export function FigmaMiniLab() {
  const [tab, setTab] = useState<PluginTab>('log');

  const switchTab = (next: PluginTab) => {
    playKeyClick('tick');
    setTab(next);
  };

  return (
    <div className="w-full">
      <LipiConsole
        compact
        bodyColor="#FF8A00"
        bezelTextColor="#17152A"
        bezelLabel="FIGMA · MIT"
        screenTheme="cream"
        mainAction={{
          label: 'Open lipi-figma on GitHub',
          href: LIPI_LINKS.figmaRepo,
          external: true,
          tone: 'ink',
        }}
        footerBar={
          <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Lipi Figma plugin tabs">
            {[
              { id: 'map' as const, label: 'MAP', count: '10' },
              { id: 'lib' as const, label: 'LIB', count: '1,028' },
              { id: 'log' as const, label: 'LOG', count: '44' },
            ].map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchTab(item.id)}
                  className={`lipi-btn flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-ink px-2 font-mono text-xs font-bold uppercase ${
                    active ? 'bg-ink text-lime' : 'bg-cream text-ink'
                  }`}
                >
                  <span translate="no">{item.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] tabular-nums ${
                      active ? 'bg-lime text-ink' : 'bg-ink text-cream'
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>
        }
      >
        <div className="min-h-60 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b-2 border-ink/15 pb-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet">
                <FigmaLogo size={15} weight="bold" aria-hidden="true" />
                For designers
              </p>
              <h3 className="mt-0.5 text-xl font-bold text-ink">Lipi for Figma</h3>
            </div>
            <span className="rounded-full border-2 border-ink bg-lime px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink">
              Offline
            </span>
          </div>

          {tab === 'map' && (
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-ink">
                Lock semantic types directly on Figma layers so headings never become random names.
              </p>
              <div className="divide-y divide-ink/15 border-y border-ink/15 font-mono text-xs">
                {[
                  { layer: 'user_fullname', lock: 'Name' },
                  { layer: 'shipping_line', lock: 'Address + PIN' },
                  { layer: 'upi_handle', lock: 'UPI ID' },
                  { layer: 'brand_wordmark', lock: 'Keep as is' },
                ].map((r) => (
                  <div key={r.layer} className="flex items-center justify-between gap-2 py-2">
                    <span className="font-bold text-ink">{r.layer}</span>
                    <span className="rounded-full border border-ink bg-lime px-2 py-0.5 text-[11px] font-semibold text-ink">
                      {r.lock}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'lib' && (
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-ink">
                Save brand-specific phrases locally in <code translate="no" className="font-mono text-violet">clientStorage</code>. No server sync required.
              </p>
              <div className="divide-y divide-ink/15 border-y border-ink/15 text-sm">
                <div className="flex items-center justify-between gap-2 py-2">
                  <span className="text-ink/75">Continue</span>
                  <span lang="hi" className="script-hi font-bold text-ink">जारी रखें</span>
                </div>
                <div className="flex items-center justify-between gap-2 py-2">
                  <span className="text-ink/75">Free delivery</span>
                  <span lang="hi" className="script-hi font-bold text-ink">मुफ़्त डिलीवरी</span>
                </div>
                <div className="flex items-center justify-between gap-2 py-2">
                  <span className="text-ink/75">Enter OTP</span>
                  <span lang="hi" className="script-hi font-bold text-ink">OTP डालें</span>
                </div>
              </div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-ink/70 uppercase">
                <LockKey size={13} weight="bold" aria-hidden="true" />
                <span translate="no">allowedDomains: [&quot;none&quot;]</span>
              </p>
            </div>
          )}

          {tab === 'log' && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-ink">
                Interactive report after each run: unknown strings stay English and click straight to the layer.
              </p>
              <div className="grid grid-cols-3 gap-2 text-center font-mono">
                <div className="rounded-xl border-2 border-ink bg-mascot-green/20 px-2 py-2">
                  <span className="block text-lg font-bold text-ink tabular-nums">
                    {PHRASEBOOK_STATS.standard}
                  </span>
                  <span className="text-[11px] font-semibold text-ink/75">Standard</span>
                </div>
                <div className="rounded-xl border-2 border-ink bg-mascot-gold/30 px-2 py-2">
                  <span className="block text-lg font-bold text-ink tabular-nums">
                    {PHRASEBOOK_STATS.good}
                  </span>
                  <span className="text-[11px] font-semibold text-ink/75">Good</span>
                </div>
                <div className="rounded-xl border-2 border-ink bg-marigold/30 px-2 py-2">
                  <span className="block text-lg font-bold text-ink tabular-nums">
                    {PHRASEBOOK_STATS.needsReview}
                  </span>
                  <span className="text-[11px] font-semibold text-ink/75">Review</span>
                </div>
              </div>
              <div className="flex items-start gap-2 rounded-xl border-2 border-ink/25 bg-cream px-3 py-2 text-xs text-ink">
                <Warning size={15} weight="bold" className="mt-0.5 shrink-0 text-mascot-kumkum" aria-hidden="true" />
                <span>
                  Flags fixed-width <strong>Snug layers</strong> alongside <code className="font-mono">needs-review</code> copy before handoff.
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className="text-xs font-medium text-ink/70">
              Duplicate, in-place, restore
            </span>
            <a
              href={LIPI_LINKS.figmaCreatives}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-violet underline decoration-2 underline-offset-4"
            >
              <span>Launch creatives Figma file</span>
              <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      </LipiConsole>
    </div>
  );
}
