import type { ReactNode, Ref } from 'react';
import poseHero from '../assets/pose-hero.webp';
import poseConfused from '../assets/pose-confused.webp';
import poseExplaining from '../assets/pose-explaining.webp';
import poseCelebrating from '../assets/pose-celebrating.webp';

export type MascotPose = 'hero' | 'confused' | 'explaining' | 'celebrating';

const MASCOT_MAP: Record<
  MascotPose,
  { src: string; width: number; height: number; alt: string; offsetClass: string }
> = {
  hero: {
    src: poseHero,
    width: 900,
    height: 895,
    alt: 'Lipi the green parrot mascot with a red bindi and gold collar pendant, waving one wing and pointing toward the console',
    offsetClass: 'top-0 -right-1 w-[108px] sm:top-0 sm:-right-4 sm:w-[144px] lg:top-0 lg:-right-5 lg:w-[168px]',
  },
  confused: {
    src: poseConfused,
    width: 720,
    height: 1129,
    alt: 'Lipi the green parrot mascot with wings crossed and one eyebrow raised, questioning an English-only interface',
    offsetClass: 'top-0 -right-0.5 w-[78px] sm:top-0 sm:-right-3 sm:w-[104px] lg:top-0 lg:-right-4 lg:w-[118px]',
  },
  explaining: {
    src: poseExplaining,
    width: 820,
    height: 919,
    alt: 'Lipi the green parrot mascot smiling excitedly and pointing out the three steps',
    offsetClass: 'top-0 -right-1 w-[100px] sm:top-0 sm:-right-4 sm:w-[134px] lg:top-0 lg:-right-5 lg:w-[154px]',
  },
  celebrating: {
    src: poseCelebrating,
    width: 840,
    height: 855,
    alt: 'Lipi the green parrot mascot celebrating with both wings raised',
    offsetClass: 'top-0 -right-1 w-[108px] sm:top-0 sm:-right-4 sm:w-[142px] lg:top-0 lg:-right-5 lg:w-[164px]',
  },
};

export interface LipiConsoleProps {
  bodyColor: string;
  bezelLabel: string;
  bezelTextColor?: string;
  bezelChipBg?: string;
  bezelChipText?: string;
  bezelControls?: ReactNode;
  osLabel?: string;
  ledColor?: 'lime' | 'marigold';
  screenTheme?: 'cream' | 'ink';
  shadowVariant?: 'ink' | 'lime' | 'ink-sm';
  mascot?: MascotPose;
  mascotPriority?: 'high' | 'auto';
  mainAction?: {
    label: string;
    href?: string;
    external?: boolean;
    onClick?: () => void;
    tone?: 'lime' | 'ink' | 'gold' | 'cream';
    ariaLabel?: string;
  };
  onButtonA?: () => void;
  onButtonB?: () => void;
  buttonALabel?: string;
  buttonBLabel?: string;
  onDpadLeft?: () => void;
  onDpadRight?: () => void;
  compact?: boolean;
  stretch?: boolean;
  children: ReactNode;
  footerBar?: ReactNode;
  className?: string;
  screenId?: string;
  ariaLive?: 'off' | 'polite';
  shellRef?: Ref<HTMLDivElement>;
  dataGsapConsole?: string;
}

export function LipiConsole({
  bodyColor,
  bezelLabel,
  bezelTextColor = '#FFF1D0',
  bezelChipBg = '#17152A',
  bezelChipText = '#FFF1D0',
  bezelControls,
  osLabel = 'LIPI OS',
  ledColor = 'lime',
  screenTheme = 'cream',
  shadowVariant = 'ink',
  mascot,
  mascotPriority = 'auto',
  mainAction,
  onButtonA,
  onButtonB,
  buttonALabel = 'Next',
  buttonBLabel = 'Previous',
  onDpadLeft,
  onDpadRight,
  compact = false,
  stretch = false,
  children,
  footerBar,
  className = '',
  screenId,
  ariaLive = 'off',
  shellRef,
  dataGsapConsole = 'console',
}: LipiConsoleProps) {
  const mascotInfo = mascot ? MASCOT_MAP[mascot] : null;

  const shadowClass =
    shadowVariant === 'lime'
      ? 'shadow-console-lime border-ink'
      : shadowVariant === 'ink-sm'
        ? 'shadow-console-sm border-ink'
        : 'shadow-console border-ink';

  const actionToneClass =
    mainAction?.tone === 'ink'
      ? 'bg-ink text-cream'
      : mainAction?.tone === 'gold'
        ? 'bg-mascot-gold text-ink'
        : mainAction?.tone === 'cream'
          ? 'bg-cream text-ink'
          : 'bg-lime text-ink';

  const screenClass =
    screenTheme === 'ink'
      ? 'bg-ink text-cream'
      : 'bg-cream text-ink';

  return (
    <div
      data-gsap={dataGsapConsole}
      className={`relative w-full ${
        mascot ? 'pt-16 sm:pt-24 lg:pt-28' : ''
      } ${stretch ? 'flex flex-1 flex-col' : ''} ${className}`}
    >
      <div
        ref={shellRef}
        className={`console-body relative rounded-3xl border-[3px] border-b-[6px] ${shadowClass} ${
          compact ? 'p-4' : 'p-4 sm:p-5 md:p-6'
        } ${stretch ? 'flex flex-1 flex-col' : ''}`}
        style={{ backgroundColor: bodyColor }}
      >
        {/* Top bezel status bar */}
        <div
          className={`mb-3 flex flex-wrap items-center justify-between gap-2 ${
            mascot ? 'pr-20 sm:pr-28 lg:pr-32' : ''
          }`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              translate="no"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-[0.08em] uppercase sm:text-xs"
              style={{ backgroundColor: bezelChipBg, color: bezelChipText }}
            >
              <span
                className={`h-2 w-2 rounded-full border border-ink ${
                  ledColor === 'marigold' ? 'bg-marigold' : 'bg-lime'
                }`}
                aria-hidden="true"
              />
              {bezelLabel}
            </span>
            {bezelControls}
          </div>
          <span
            translate="no"
            className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase sm:text-xs"
            style={{ color: bezelTextColor }}
          >
            {osLabel}
          </span>
        </div>

        {/* Recessed screen well */}
        <div
          id={screenId}
          aria-live={ariaLive}
          className={`relative overflow-hidden rounded-2xl border-[3px] border-ink ${screenClass} ${
            compact ? 'p-4 sm:p-5' : 'p-4 sm:p-6 md:p-7'
          } ${stretch ? 'flex flex-1 flex-col justify-between' : ''}`}
        >
          {children}
        </div>

        {/* Hardware control deck */}
        <div
          className={`mt-4 flex items-center justify-between gap-3 ${
            compact ? 'mt-4 gap-2.5' : ''
          }`}
        >
          {/* D-pad + subtle hardware speaker grille */}
          <div className="flex shrink-0 items-center gap-2.5">
            <div
              className="relative flex h-12 w-12 shrink-0 items-center justify-center"
              aria-hidden={!onDpadLeft && !onDpadRight}
            >
              <div className="pointer-events-none absolute h-4 w-12 rounded border-2 border-ink bg-ink" />
              <div className="pointer-events-none absolute h-12 w-4 rounded border-2 border-ink bg-ink" />
              <div className="pointer-events-none relative h-2.5 w-2.5 rounded-full bg-cream/20" />
              {onDpadLeft && (
                <button
                  type="button"
                  onClick={onDpadLeft}
                  aria-label="Previous language"
                  className="absolute inset-y-0 left-0 w-1/2 cursor-pointer rounded-l-md bg-transparent focus-ring-ink"
                />
              )}
              {onDpadRight && (
                <button
                  type="button"
                  onClick={onDpadRight}
                  aria-label="Next language"
                  className="absolute inset-y-0 right-0 w-1/2 cursor-pointer rounded-r-md bg-transparent focus-ring-ink"
                />
              )}
            </div>
            {!compact && (
              <div className="hidden flex-col gap-1 sm:flex" aria-hidden="true">
                <span className="block h-1 w-4 -rotate-12 rounded-full bg-ink/40" />
                <span className="block h-1 w-4 -rotate-12 rounded-full bg-ink/40" />
                <span className="block h-1 w-4 -rotate-12 rounded-full bg-ink/40" />
              </div>
            )}
          </div>

          {/* Main action button */}
          {mainAction ? (
            mainAction.href ? (
              <a
                href={mainAction.href}
                target={mainAction.external ? '_blank' : undefined}
                rel={mainAction.external ? 'noopener noreferrer' : undefined}
                aria-label={mainAction.ariaLabel}
                className={`lipi-btn inline-flex min-h-11 flex-1 items-center justify-center rounded-full border-[2.5px] border-ink px-4 py-2 text-center font-sans text-xs font-bold tracking-[0.04em] uppercase sm:min-h-12 sm:px-6 sm:text-sm ${actionToneClass}`}
              >
                {mainAction.label}
              </a>
            ) : (
              <button
                type="button"
                onClick={mainAction.onClick}
                aria-label={mainAction.ariaLabel}
                className={`lipi-btn inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-full border-[2.5px] border-ink px-4 py-2 text-center font-sans text-xs font-bold tracking-[0.04em] uppercase sm:min-h-12 sm:px-6 sm:text-sm ${actionToneClass}`}
              >
                {mainAction.label}
              </button>
            )
          ) : (
            <div className="flex-1" />
          )}

          {/* B & A buttons */}
          <div className="flex shrink-0 items-center gap-2">
            {onButtonB ? (
              <button
                type="button"
                onClick={onButtonB}
                aria-label={buttonBLabel}
                className="lipi-btn flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-[2.5px] border-ink bg-violet font-mono text-xs font-bold text-cream sm:h-10 sm:w-10"
              >
                B
              </button>
            ) : (
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full border-[2.5px] border-ink bg-violet font-mono text-xs font-bold text-cream sm:h-10 sm:w-10"
              >
                B
              </span>
            )}
            {onButtonA ? (
              <button
                type="button"
                onClick={onButtonA}
                aria-label={buttonALabel}
                className="lipi-btn flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-[2.5px] border-ink bg-lime font-mono text-xs font-bold text-ink sm:h-10 sm:w-10"
              >
                A
              </button>
            ) : (
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full border-[2.5px] border-ink bg-lime font-mono text-xs font-bold text-ink sm:h-10 sm:w-10"
              >
                A
              </span>
            )}
          </div>
        </div>

        {/* Optional plugin-style bottom pill bar (MAP / LIB / LOG) */}
        {footerBar && <div className="mt-3.5">{footerBar}</div>}
      </div>

      {/* Overlapping mascot pose */}
      {mascotInfo && (
        <img
          src={mascotInfo.src}
          width={mascotInfo.width}
          height={mascotInfo.height}
          alt={mascotInfo.alt}
          data-gsap={mascotPriority === 'high' ? 'hero-mascot' : 'mascot'}
          loading={mascotPriority === 'high' ? 'eager' : 'lazy'}
          decoding={mascotPriority === 'high' ? 'sync' : 'async'}
          fetchPriority={mascotPriority === 'high' ? 'high' : 'auto'}
          style={{ aspectRatio: `${mascotInfo.width} / ${mascotInfo.height}` }}
          className={`gsap-mascot pointer-events-none absolute z-10 h-auto select-none ${mascotInfo.offsetClass}`}
        />
      )}
    </div>
  );
}
