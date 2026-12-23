import { useState } from 'react';
import { ArrowUpRight, X } from '@phosphor-icons/react';
import {
  LIPI_LINKS,
  PHRASEBOOK_STATS,
  SCHEDULED_LANGUAGES,
  getLangByCode,
  type DeepLangCode,
  type ScheduledLanguage,
} from '../data/lipiData';
import { playKeyClick } from '../lib/synthSfx';

type CoverageFilter = 'all' | 'deep' | 'planned';

const LANG_ISO: Record<string, string> = {
  Hindi: 'hi',
  Malayalam: 'ml',
  Tamil: 'ta',
  Telugu: 'te',
  Kannada: 'kn',
  Bengali: 'bn',
  Marathi: 'mr',
  Assamese: 'as',
  Bodo: 'brx',
  Dogri: 'doi',
  Gujarati: 'gu',
  Kashmiri: 'ks',
  Konkani: 'kok',
  Maithili: 'mai',
  Manipuri: 'mni',
  Nepali: 'ne',
  Odia: 'or',
  Punjabi: 'pa',
  Sanskrit: 'sa',
  Santali: 'sat',
  Sindhi: 'sd',
  Urdu: 'ur',
};

interface CoverageWallProps {
  onSelectDeepLang: (code: DeepLangCode) => void;
}

export function CoverageWall({ onSelectDeepLang }: CoverageWallProps) {
  const [filter, setFilter] = useState<CoverageFilter>('all');
  const [selectedPlanned, setSelectedPlanned] = useState<ScheduledLanguage | null>(null);

  const filtered = SCHEDULED_LANGUAGES.filter((l) =>
    filter === 'all' ? true : l.status === filter
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.2rem)] text-ink">
            <span className="block">Every script.</span>
            <span className="block text-violet">Every state.</span>
          </h2>
          <p className="mt-3 max-w-[58ch] text-base text-ink/85 sm:text-lg">
            {PHRASEBOOK_STATS.deepPacks} deep packs live today. {PHRASEBOOK_STATS.plannedPacks} scheduled languages planned and open for contributors.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter scheduled Indian languages"
          className="inline-flex flex-wrap items-center gap-2"
        >
          {[
            { id: 'all' as const, label: `All ${PHRASEBOOK_STATS.scheduledTotal}` },
            { id: 'deep' as const, label: `${PHRASEBOOK_STATS.deepPacks} deep live` },
            { id: 'planned' as const, label: `${PHRASEBOOK_STATS.plannedPacks} open` },
          ].map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  playKeyClick('tick');
                  setFilter(item.id);
                }}
                className={`lipi-btn h-10 cursor-pointer rounded-full border-2 border-ink px-4 text-xs font-semibold tabular-nums ${
                  active ? 'bg-ink text-lime' : 'bg-cream text-ink'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {filtered.map((lang) => {
          if (lang.status === 'deep' && lang.code) {
            const deep = getLangByCode(lang.code);
            return (
              <button
                key={lang.name}
                type="button"
                data-gsap="lang-tile"
                onClick={() => {
                  playKeyClick('press');
                  setSelectedPlanned(null);
                  onSelectDeepLang(deep.code);
                }}
                style={{
                  backgroundColor: deep.color,
                  color: deep.textOnColor,
                }}
                className="lipi-keycap flex min-h-28 cursor-pointer flex-col items-start justify-between rounded-2xl border-[2.5px] border-ink p-4 text-left"
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <span
                    lang={deep.code}
                    className={`${lang.scriptClass} text-xl font-bold leading-tight`}
                  >
                    {lang.nativeName}
                  </span>
                  <span className="rounded-full border border-ink bg-cream px-2 py-0.5 font-mono text-[11px] font-semibold text-ink">
                    Live
                  </span>
                </div>
                <div className="mt-2">
                  <p className="text-sm font-bold leading-tight">{lang.name}</p>
                  <p className="text-xs">{lang.script}</p>
                </div>
              </button>
            );
          }

          const isSelected = selectedPlanned?.name === lang.name;
          const iso = LANG_ISO[lang.name];
          return (
            <button
              key={lang.name}
              type="button"
              data-gsap="lang-tile"
              aria-expanded={isSelected}
              onClick={() => {
                playKeyClick('tick');
                setSelectedPlanned(isSelected ? null : lang);
              }}
              className={`flex min-h-28 cursor-pointer flex-col items-start justify-between rounded-2xl border-2 p-4 text-left transition-colors duration-150 ${
                isSelected
                  ? 'border-solid border-ink bg-lime text-ink shadow-console-sm'
                  : 'border-dashed border-ink/45 bg-cream text-ink/80 hover:border-ink hover:bg-lime/25'
              }`}
            >
              <div className="flex w-full items-start justify-between gap-2">
                {lang.rtl ? (
                  <bdi
                    dir="rtl"
                    lang={iso}
                    className={`${lang.scriptClass} text-xl font-semibold leading-tight tracking-normal text-ink`}
                  >
                    {lang.nativeName}
                  </bdi>
                ) : (
                  <span
                    lang={iso}
                    className={`${lang.scriptClass} text-xl font-semibold leading-tight text-ink`}
                  >
                    {lang.nativeName}
                  </span>
                )}
                <span
                  className={`font-mono text-[11px] font-semibold ${
                    isSelected ? 'text-ink' : 'text-ink/60'
                  }`}
                >
                  {lang.rtl ? 'RTL' : 'Open'}
                </span>
              </div>
              <div className="mt-2">
                <p className="text-sm font-bold leading-tight text-ink">{lang.name}</p>
                <p className="text-xs text-ink/70">{lang.script}</p>
              </div>
            </button>
          );
        })}

        {filter === 'all' && (
          <a
            href={LIPI_LINKS.languagePackIssues}
            target="_blank"
            rel="noopener noreferrer"
            data-gsap="lang-tile"
            className="lipi-keycap col-span-2 flex min-h-28 flex-col items-start justify-between rounded-2xl border-[2.5px] border-ink bg-violet p-4 text-cream"
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-lime">
                15 scheduled packs open
              </span>
              <ArrowUpRight size={18} weight="bold" className="text-lime" aria-hidden="true" />
            </div>
            <div>
              <p className="text-lg font-bold leading-snug text-cream">Build the next deep pack</p>
              <p className="text-xs text-cream/85">
                Claim Gujarati, Punjabi, Odia, Urdu, or your own language.
              </p>
            </div>
          </a>
        )}
      </div>

      {/* Inline detail drawer when a planned language tile is clicked */}
      {selectedPlanned && (
        <div
          role="region"
          aria-live="polite"
          aria-label={`${selectedPlanned.name} planned pack details`}
          className="flex flex-col gap-4 rounded-2xl border-[3px] border-ink bg-ink p-5 text-cream shadow-console-sm sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              {selectedPlanned.rtl ? (
                <bdi
                  dir="rtl"
                  lang={LANG_ISO[selectedPlanned.name]}
                  className={`${selectedPlanned.scriptClass} text-2xl font-bold tracking-normal text-lime`}
                >
                  {selectedPlanned.nativeName}
                </bdi>
              ) : (
                <span
                  lang={LANG_ISO[selectedPlanned.name]}
                  className={`${selectedPlanned.scriptClass} text-2xl font-bold text-lime`}
                >
                  {selectedPlanned.nativeName}
                </span>
              )}
              <span className="font-display text-2xl text-cream uppercase">
                {selectedPlanned.name}
              </span>
              <span className="rounded-full border border-lime px-2.5 py-0.5 font-mono text-[11px] font-semibold text-lime">
                {selectedPlanned.rtl ? 'Planned, RTL mirroring' : 'Planned, open pack'}
              </span>
            </div>
            <p className="text-sm text-cream/85">
              Script: <strong className="text-cream">{selectedPlanned.script}</strong>. Primary states and UTs:{' '}
              <strong className="text-cream">{selectedPlanned.states}</strong>. Until a deep pack lands, Lipi roots from the regional map and flags output needs-native-review.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={LIPI_LINKS.languagePackIssues}
              target="_blank"
              rel="noopener noreferrer"
              className="lipi-btn inline-flex h-11 items-center gap-1.5 rounded-full border-2 border-lime bg-lime px-4 text-xs font-bold tracking-[0.04em] text-ink uppercase whitespace-nowrap"
            >
              <span>Claim {selectedPlanned.name}</span>
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setSelectedPlanned(null)}
              aria-label="Close pack details"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-cream/40 text-cream hover:border-lime hover:text-lime"
            >
              <X size={16} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink/15 pt-5">
        <p className="text-base font-medium text-ink">
          Urdu, Kashmiri, and Sindhi (Perso-Arabic) are planned with RTL layout mirroring.
        </p>
        <a
          href={LIPI_LINKS.languagePackIssues}
          target="_blank"
          rel="noopener noreferrer"
          className="lipi-btn inline-flex h-12 items-center gap-2 rounded-full border-[2.5px] border-ink bg-violet px-5 text-sm font-bold tracking-[0.04em] text-cream uppercase"
        >
          <span>Claim a language pack</span>
          <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
