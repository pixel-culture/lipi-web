import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, MagnifyingGlass, X } from '@phosphor-icons/react';
import { LIPI_LINKS, PHRASEBOOK_STATS, type DeepLanguage } from '../data/lipiData';
import { playKeyClick } from '../lib/synthSfx';

interface PhrasebookPayload {
  cats: string[];
  langs: string[];
  rows: Array<[string, string, number, string[]]>;
}

const CONF_META: Record<number, { label: string; cls: string }> = {
  2: { label: 'Standard', cls: 'bg-mascot-green text-ink' },
  1: { label: 'Good', cls: 'bg-mascot-gold text-ink' },
  0: { label: 'Needs review', cls: 'bg-marigold text-ink' },
};

interface PhrasebookExplorerProps {
  activeLang: DeepLanguage;
}

export function PhrasebookExplorer({ activeLang }: PhrasebookExplorerProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [data, setData] = useState<PhrasebookPayload | null>(null);
  const [loadErr, setLoadErr] = useState(false);
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<string>('all');
  const [onlyReview, setOnlyReview] = useState(false);

  const loadData = () => {
    if (data) return;
    import('../data/phrasebook.json')
      .then((mod) => setData(mod.default as PhrasebookPayload))
      .catch(() => setLoadErr(true));
  };

  useEffect(() => {
    const el = rootRef.current;
    if (!el || data) return;
    if (!('IntersectionObserver' in window)) {
      loadData();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          loadData();
          io.disconnect();
        }
      },
      { rootMargin: '420px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [data]);

  const langIdx = data ? Math.max(0, data.langs.indexOf(activeLang.code)) : 0;

  const matches = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    return data.rows.filter((row) => {
      if (onlyReview && row[2] !== 0) return false;
      if (catFilter !== 'all' && row[1] !== catFilter) return false;
      if (!q) return true;
      return (
        row[0].toLowerCase().includes(q) ||
        row[1].toLowerCase().includes(q) ||
        (row[3][langIdx] || '').toLowerCase().includes(q)
      );
    });
  }, [data, query, catFilter, onlyReview, langIdx]);

  const shown = matches.slice(0, 10);

  return (
    <div ref={rootRef} className="space-y-4 border-t border-cream/20 pt-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h4 className="text-lg font-semibold text-cream">
            Search the phrasebook in {activeLang.name}
          </h4>
          <p className="mt-1 text-sm text-cream/75">
            All {PHRASEBOOK_STATS.total.toLocaleString('en-IN')} entries loaded offline from the Lipi for Figma phrasebook.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            loadData();
            playKeyClick('mode');
            setOnlyReview((prev) => !prev);
          }}
          aria-pressed={onlyReview}
          className={`h-10 shrink-0 cursor-pointer rounded-full border-2 px-4 text-xs font-semibold transition-colors duration-150 ${
            onlyReview
              ? 'border-marigold bg-marigold text-ink'
              : 'border-cream/35 bg-transparent text-cream hover:border-lime hover:text-lime'
          }`}
        >
          {onlyReview ? 'Showing needs review (44)' : 'Needs review only (44)'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_208px]">
        <div className="relative">
          <MagnifyingGlass
            size={16}
            weight="bold"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-cream/55"
          />
          <input
            id="phrasebook-search"
            type="search"
            aria-label={`Search ${PHRASEBOOK_STATS.total.toLocaleString('en-IN')} offline Lipi phrases`}
            autoComplete="off"
            value={query}
            onFocus={loadData}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search OTP, delivery, cart"
            className="h-12 w-full rounded-xl border-2 border-cream/30 bg-ink pr-10 pl-10 text-base text-cream placeholder:text-cream/45 focus:border-lime"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-cream/70 hover:bg-cream/15 hover:text-cream"
            >
              <X size={14} weight="bold" aria-hidden="true" />
            </button>
          )}
        </div>

        <select
          id="phrasebook-cat"
          aria-label="Filter phrasebook by category"
          value={catFilter}
          onFocus={loadData}
          onChange={(e) => {
            playKeyClick('tick');
            setCatFilter(e.target.value);
          }}
          className="h-12 w-full cursor-pointer rounded-xl border-2 border-cream/30 bg-ink px-4 text-sm font-medium text-cream focus:border-lime"
        >
          <option value="all" className="bg-ink text-cream">
            All 21 categories
          </option>
          {data?.cats.map((c) => (
            <option key={c} value={c} className="bg-ink text-cream">
              {c}
            </option>
          ))}
        </select>
      </div>

      {loadErr ? (
        <p role="alert" className="rounded-xl border border-marigold px-4 py-3 text-sm text-marigold">
          Could not load the phrasebook preview. Refresh the page to retry.
        </p>
      ) : !data ? (
        <div
          role="status"
          aria-busy="true"
          className="border-y border-cream/15 py-4 text-sm text-cream/65"
        >
          Loading {PHRASEBOOK_STATS.total.toLocaleString('en-IN')} entries…
        </div>
      ) : shown.length === 0 ? (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 border-y border-cream/20 py-5 text-sm text-cream/85"
        >
          <span>No phrases match “{query}” in this filter.</span>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCatFilter('all');
              setOnlyReview(false);
            }}
            className="h-9 cursor-pointer rounded-full border-2 border-lime px-3.5 text-xs font-semibold text-lime"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
          <div className="divide-y divide-cream/15 border-y border-cream/20">
            {shown.map(([en, cat, conf, tr]) => {
              const meta = CONF_META[conf] ?? CONF_META[1];
              return (
                <div
                  key={`${cat}-${en}`}
                  className="grid grid-cols-1 items-center gap-2 py-3 sm:grid-cols-[1fr_1.15fr_auto] sm:gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-cream">{en}</p>
                    <p className="text-xs text-cream/55 capitalize">{cat}</p>
                  </div>
                  <p
                    lang={activeLang.code}
                    className={`${activeLang.scriptClass} min-w-0 text-base font-semibold text-lime sm:text-lg`}
                  >
                    {tr[langIdx]}
                  </p>
                  <div className="flex items-center gap-2 sm:justify-end">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${meta.cls}`}
                    >
                      {meta.label}
                    </span>
                    {conf === 0 && (
                      <a
                        href={LIPI_LINKS.nativeReviewIssues}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Suggest a native review fix for "${en}"`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-cream/35 text-cream hover:border-lime hover:text-lime"
                      >
                        <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <p aria-live="polite" className="text-xs text-cream/65 tabular-nums">
            Showing {shown.length} of {matches.length.toLocaleString('en-IN')} matching entries ({data.rows.length.toLocaleString('en-IN')} total).
          </p>
        </>
      )}
    </div>
  );
}
