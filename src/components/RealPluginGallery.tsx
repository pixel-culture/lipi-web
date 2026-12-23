import { useState } from 'react';
import pluginHi from '../assets/plugin/plugin-hi-console.webp';
import pluginMl from '../assets/plugin/plugin-ml-console.webp';
import pluginTaStress from '../assets/plugin/plugin-ta-stress.webp';
import pluginMap from '../assets/plugin/plugin-map.webp';
import pluginLog from '../assets/plugin/plugin-log.webp';
import { playKeyClick } from '../lib/synthSfx';

interface ShotItem {
  id: string;
  label: string;
  caption: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

// Hindi console placed first and active by default
const SHOTS: ShotItem[] = [
  {
    id: 'hi',
    label: 'Hindi console',
    caption: 'Real Hindi orange theme with live Devanagari preview, 7 script keycaps, and MAP/LIB/LOG tabs.',
    src: pluginHi,
    width: 720,
    height: 720,
    alt: 'Real Lipi for Figma plugin screenshot showing the Hindi orange gamepad console with live preview',
  },
  {
    id: 'ml',
    label: 'Malayalam',
    caption: 'Adaptive Malayalam green console with offline badge, deterministic #42 seed, and In-place/Restore.',
    src: pluginMl,
    width: 600,
    height: 914,
    alt: 'Real Lipi for Figma plugin screenshot showing the Malayalam green console',
  },
  {
    id: 'ta-stress',
    label: 'Tamil Stress!',
    caption: 'Tamil red theme toggled into Stress! mode to expose long-string clipping before engineering handoff.',
    src: pluginTaStress,
    width: 600,
    height: 914,
    alt: 'Real Lipi for Figma plugin screenshot showing Tamil red theme in Stress Test mode',
  },
  {
    id: 'map',
    label: 'MAP overrides',
    caption: 'Lock semantic layer types (Name, Address, UI / Sentence) and pair Master to Target frames right on the canvas.',
    src: pluginMap,
    width: 600,
    height: 914,
    alt: 'Real Lipi for Figma plugin screenshot showing the MAP layer tagging and frame pairing view',
  },
  {
    id: 'log',
    label: 'LOG report',
    caption: 'Post-run report showing translated, localized, needs-review, and Snug-layer counts with inline library saving.',
    src: pluginLog,
    width: 600,
    height: 914,
    alt: 'Real Lipi for Figma plugin screenshot showing the LOG audit report with snug layers and inline save',
  },
];

export function RealPluginGallery() {
  const [activeId, setActiveId] = useState<string>('hi');
  const active = SHOTS.find((s) => s.id === activeId) ?? SHOTS[0];

  return (
    <div className="grid grid-cols-1 items-center gap-8 border-t-2 border-lime/30 pt-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
      <div className="space-y-5">
        <div>
          <h3 className="font-display text-[clamp(2rem,4vw,3.1rem)] text-cream">
            Inside the actual Figma plugin
          </h3>
          <p className="mt-3 max-w-[42ch] text-base text-cream/85">
            {active.caption}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Real Lipi Figma plugin screenshots"
          className="flex flex-wrap gap-2"
        >
          {SHOTS.map((shot) => {
            const isSel = shot.id === active.id;
            return (
              <button
                key={shot.id}
                type="button"
                role="tab"
                aria-selected={isSel}
                onClick={() => {
                  playKeyClick('tick');
                  setActiveId(shot.id);
                }}
                className={`lipi-btn h-10 cursor-pointer rounded-full border-2 border-ink px-4 text-xs font-semibold ${
                  isSel ? 'bg-lime text-ink' : 'bg-cream/90 text-ink hover:bg-cream'
                }`}
              >
                {shot.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center">
        <div className="overflow-hidden rounded-3xl border-[3px] border-ink bg-ink p-3 shadow-console-lime">
          <img
            key={active.id}
            src={active.src}
            width={active.width}
            height={active.height}
            alt={active.alt}
            loading="lazy"
            decoding="async"
            style={{ aspectRatio: `${active.width} / ${active.height}` }}
            className="max-h-[520px] w-auto rounded-2xl object-contain"
          />
        </div>
      </div>
    </div>
  );
}
