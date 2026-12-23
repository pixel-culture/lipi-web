import { useState } from 'react';
import { Pause, Play } from '@phosphor-icons/react';
import { SCHEDULED_LANGUAGES } from '../data/lipiData';

const LANG_ISO: Record<string, string> = {
  Assamese: 'as',
  Bengali: 'bn',
  Bodo: 'brx',
  Dogri: 'doi',
  Gujarati: 'gu',
  Hindi: 'hi',
  Kannada: 'kn',
  Kashmiri: 'ks',
  Konkani: 'kok',
  Maithili: 'mai',
  Malayalam: 'ml',
  Manipuri: 'mni',
  Marathi: 'mr',
  Nepali: 'ne',
  Odia: 'or',
  Punjabi: 'pa',
  Sanskrit: 'sa',
  Santali: 'sat',
  Sindhi: 'sd',
  Tamil: 'ta',
  Telugu: 'te',
  Urdu: 'ur',
};

export function ScriptRibbon() {
  const [paused, setPaused] = useState(false);

  const items = SCHEDULED_LANGUAGES.map((l) => ({
    native: l.nativeName,
    name: l.name,
    iso: LANG_ISO[l.name],
    scriptClass: l.scriptClass,
    deep: l.status === 'deep',
    rtl: l.rtl,
  }));

  const renderGroup = (keyPrefix: string, hidden?: boolean) => (
    <div
      aria-hidden={hidden || undefined}
      className={`ribbon-track flex w-max shrink-0 items-center gap-8 pr-8 ${
        hidden ? 'ribbon-clone' : ''
      }`}
      data-paused={paused ? 'true' : 'false'}
    >
      {items.map((item) => (
        <span
          key={`${keyPrefix}-${item.name}`}
          className="inline-flex shrink-0 items-baseline gap-2 whitespace-nowrap"
        >
          <bdi
            lang={item.iso}
            dir={item.rtl ? 'rtl' : undefined}
            className={`${item.scriptClass} text-lg font-medium tracking-normal ${
              item.deep ? 'text-lime' : 'text-cream/75'
            }`}
          >
            {item.native}
          </bdi>
          <span className="text-xs font-normal text-cream/55">{item.name}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="relative overflow-hidden border-y-2 border-ink bg-ink py-4 text-cream"
      aria-label="All 22 scheduled Indian languages"
    >
      <div className="flex items-center">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play scrolling language ribbon' : 'Pause scrolling language ribbon'}
          className="focus-ring-lime z-10 ml-4 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-lime bg-ink text-lime transition-colors duration-150 hover:bg-lime hover:text-ink sm:ml-6"
        >
          {paused ? (
            <Play size={14} weight="fill" aria-hidden="true" />
          ) : (
            <Pause size={14} weight="fill" aria-hidden="true" />
          )}
        </button>

        <div className="no-scrollbar relative ml-4 flex min-w-0 flex-1 overflow-x-auto overflow-y-hidden">
          {renderGroup('a', false)}
          {renderGroup('b', true)}
        </div>
      </div>
    </div>
  );
}
