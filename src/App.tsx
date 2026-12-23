import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  ArrowsClockwise,
  DeviceMobile,
  FigmaLogo,
  GithubLogo,
  Plus,
  SquaresFour,
  TerminalWindow,
  Warning,
} from '@phosphor-icons/react';
import { CoverageWall } from './components/CoverageWall';
import { FigmaMiniLab } from './components/FigmaMiniLab';
import { HowItWorksStage } from './components/HowItWorksStage';
import { HudNav } from './components/HudNav';
import { IndianFormatLab } from './components/IndianFormatLab';
import { LipiConsole } from './components/LipiConsole';
import { LocaliseWipe } from './components/LocaliseWipe';
import { PhrasebookExplorer } from './components/PhrasebookExplorer';
import { RealPluginGallery } from './components/RealPluginGallery';
import { ScriptRibbon } from './components/ScriptRibbon';
import { SkillTerminal } from './components/SkillTerminal';
import {
  DEEP_LANGUAGES,
  KEPT_LOANWORDS,
  LIPI_LINKS,
  PHRASEBOOK_STATS,
  getLangByCode,
  isDeepLangCode,
  type DeepLangCode,
} from './data/lipiData';
import { playKeyClick, setSfxEnabled } from './lib/synthSfx';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HERO_QUICK_CODES: DeepLangCode[] = ['hi', 'ml', 'ta', 'te'];

const CONTRIBUTE_ROWS = [
  {
    num: '01',
    title: 'Native review',
    detail: 'Confirm or rewrite entries marked needs-review in your language. 15 minutes, direct impact.',
    href: LIPI_LINKS.nativeReviewIssues,
    label: 'native-review',
  },
  {
    num: '02',
    title: 'Localities and PINs',
    detail: 'Submit real neighbourhoods and valid 6-digit PIN ranges for cities you know well.',
    href: LIPI_LINKS.goodFirstIssues,
    label: 'good first issue',
  },
  {
    num: '03',
    title: 'Regional names',
    detail: 'Expand fictional name sets in native script and Latin for authentic local swaps.',
    href: LIPI_LINKS.skillContributing,
    label: 'CONTRIBUTING.md',
  },
  {
    num: '04',
    title: 'Language packs',
    detail: '15 scheduled languages are open in the architecture. Build the next deep pack.',
    href: LIPI_LINKS.languagePackIssues,
    label: 'language-pack',
  },
];

function getInitialLanguage(): DeepLangCode {
  if (typeof window === 'undefined') return 'hi';
  const param = new URLSearchParams(window.location.search).get('lang');
  return isDeepLangCode(param) ? param : 'hi';
}

export default function App() {
  const [activeCode, setActiveCode] = useState<DeepLangCode>(getInitialLanguage);
  const [seedIndex, setSeedIndex] = useState<number>(0);
  const [stressMode, setStressMode] = useState<boolean>(false);
  const [labView, setLabView] = useState<'overview' | 'phone'>('overview');
  const [sfxOn, setSfxOn] = useState<boolean>(false);
  const [activeBandId, setActiveBandId] = useState<string>('hero');

  const pageRef = useRef<HTMLDivElement | null>(null);
  const heroShellRef = useRef<HTMLDivElement | null>(null);
  const switcherShellRef = useRef<HTMLDivElement | null>(null);
  const switcherScreenRef = useRef<HTMLDivElement | null>(null);
  const heroScreenRef = useRef<HTMLDivElement | null>(null);
  const keycapRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeLang = getLangByCode(activeCode);
  const activeIndex = DEEP_LANGUAGES.findIndex((l) => l.code === activeCode);
  const activeVariant = activeLang.variants[seedIndex % activeLang.variants.length];

  // Sync URL query param (?lang=<code>) without history spam
  useEffect(() => {
    const url = new URL(window.location.href);
    if (activeCode === 'hi') {
      url.searchParams.delete('lang');
    } else {
      url.searchParams.set('lang', activeCode);
    }
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  }, [activeCode]);

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxEnabled(next);
    setSfxOn(next);
    if (next) playKeyClick('mode');
  };

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Always track active band (works under reduced motion and instant jumps)
      const bands = gsap.utils.toArray<HTMLElement>('main > section[data-band]');
      bands.forEach((band) => {
        const bandId = band.dataset.band || 'hero';
        if (bandId === 'products') return;
        ScrollTrigger.create({
          trigger: band,
          start: 'top 52%',
          end: 'bottom 52%',
          onToggle: (self) => {
            if (self.isActive) setActiveBandId(bandId);
          },
        });
      });
      (['figma', 'skill'] as const).forEach((subId) => {
        const el = document.getElementById(subId);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 45%',
          onToggle: (self) => {
            if (self.isActive) setActiveBandId(subId);
          },
        });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Scrubbed HUD scroll progress rail
        const progressEl = document.getElementById('hud-scroll-progress');
        if (progressEl) {
          gsap.fromTo(
            progressEl,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '#main-content',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.25,
              },
            }
          );
        }

        // 2. Hero poster boot timeline (runs once, snappy <= 0.85s)
        const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
        heroTl
          .from('[data-gsap="hero-copy"]', {
            y: 24,
            opacity: 0,
            duration: 0.52,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          })
          .from(
            '[data-gsap="hero-console"]',
            {
              y: 30,
              scale: 0.96,
              opacity: 0,
              duration: 0.62,
              ease: 'back.out(1.18)',
              clearProps: 'transform,opacity',
            },
            0.1
          )
          .from(
            '[data-gsap="hero-mascot"]',
            {
              y: 20,
              rotation: 6,
              opacity: 0,
              duration: 0.54,
              ease: 'back.out(1.4)',
              clearProps: 'transform,opacity',
            },
            0.22
          );
      });

      // Desktop-only subtle tabletop mascot parallax + hero console tilt
      mm.add(
        '(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
        () => {
          const shell = heroShellRef.current;
          const heroBand = shell?.closest('section');
          if (shell && heroBand) {
            gsap.set(shell, { transformPerspective: 1100, transformStyle: 'preserve-3d' });
            const rotX = gsap.quickTo(shell, 'rotationX', { duration: 0.35, ease: 'power2.out' });
            const rotY = gsap.quickTo(shell, 'rotationY', { duration: 0.35, ease: 'power2.out' });

            const onMove = (e: MouseEvent) => {
              const rect = heroBand.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / rect.width - 0.5;
              const ny = (e.clientY - rect.top) / rect.height - 0.5;
              rotY(nx * 4);
              rotX(-ny * 3);
            };
            const onLeave = () => {
              rotX(0);
              rotY(0);
            };
            heroBand.addEventListener('pointermove', onMove);
            heroBand.addEventListener('pointerleave', onLeave);
            return () => {
              heroBand.removeEventListener('pointermove', onMove);
              heroBand.removeEventListener('pointerleave', onLeave);
            };
          }
          return undefined;
        }
      );

      let cancelled = false;
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });

      return () => {
        cancelled = true;
        mm.revert();
      };
    },
    { scope: pageRef }
  );

  const pulseConsoleSwap = contextSafe((target: 'lang' | 'seed' | 'stress' | 'view') => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    window.requestAnimationFrame(() => {
      if (switcherScreenRef.current) {
        gsap.fromTo(
          switcherScreenRef.current,
          { opacity: 0.28, y: 7 },
          { opacity: 1, y: 0, duration: 0.22, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
      if (target === 'lang' && heroScreenRef.current) {
        gsap.fromTo(
          heroScreenRef.current,
          { opacity: 0.3, y: 5 },
          { opacity: 1, y: 0, duration: 0.2, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
      if (switcherShellRef.current) {
        gsap.fromTo(
          switcherShellRef.current,
          { scale: 0.99 },
          { scale: 1, duration: 0.18, ease: 'back.out(2.2)', clearProps: 'transform' }
        );
      }
    });
  });

  const selectLanguage = (code: DeepLangCode) => {
    playKeyClick('press');
    setActiveCode(code);
    pulseConsoleSwap('lang');
  };

  const stepLanguage = (delta: number) => {
    playKeyClick('press');
    const nextIdx = (activeIndex + delta + DEEP_LANGUAGES.length) % DEEP_LANGUAGES.length;
    setActiveCode(DEEP_LANGUAGES[nextIdx].code);
    pulseConsoleSwap('lang');
  };

  const shuffleSeed = () => {
    playKeyClick('snap');
    setSeedIndex((prev) => (prev + 1) % activeLang.variants.length);
    pulseConsoleSwap('seed');
  };

  const toggleStress = () => {
    playKeyClick('mode');
    setStressMode((prev) => !prev);
    pulseConsoleSwap('stress');
  };

  const toggleLabView = (next: 'overview' | 'phone') => {
    playKeyClick('tick');
    setLabView(next);
    pulseConsoleSwap('view');
  };

  const jumpToSwitcher = (code?: DeepLangCode) => {
    if (code) {
      playKeyClick('press');
      setActiveCode(code);
      pulseConsoleSwap('lang');
    }
    const el = document.getElementById('languages');
    el?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  const handleKeycapKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let targetIndex = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      targetIndex = (index + 1) % DEEP_LANGUAGES.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      targetIndex = (index - 1 + DEEP_LANGUAGES.length) % DEEP_LANGUAGES.length;
    } else if (event.key === 'Home') {
      targetIndex = 0;
    } else if (event.key === 'End') {
      targetIndex = DEEP_LANGUAGES.length - 1;
    }
    if (targetIndex >= 0) {
      event.preventDefault();
      playKeyClick('press');
      setActiveCode(DEEP_LANGUAGES[targetIndex].code);
      pulseConsoleSwap('lang');
      keycapRefs.current[targetIndex]?.focus();
    }
  };

  const handleLabSectionKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    const tag = (event.target as HTMLElement).tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key.toLowerCase() === 'r') {
      event.preventDefault();
      shuffleSeed();
    } else if (event.key.toLowerCase() === 's') {
      event.preventDefault();
      toggleStress();
    }
  };

  return (
    <div ref={pageRef} id="top" className="min-h-[100dvh]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:border-2 focus:border-ink focus:bg-cream focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
      >
        Skip to content
      </a>

      <HudNav
        activeSectionId={activeBandId}
        sfxOn={sfxOn}
        onToggleSfx={toggleSfx}
      />

      <main id="main-content">
        {/* 01 / MONUMENTAL POSTER HERO (Acid Lime full-bleed) */}
        <section
          data-band="hero"
          className="focus-on-light relative flex min-h-[calc(100dvh-67px)] flex-col justify-between overflow-x-clip bg-lime px-4 pt-8 pb-8 text-ink sm:px-8 sm:pt-12 sm:pb-10 lg:px-12 lg:pt-12"
        >
          <div className="mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
            <div>
              <h1
                data-gsap="hero-copy"
                className="font-display text-[clamp(3.8rem,9.8vw,8.2rem)] leading-[0.95] text-ink sm:leading-[0.89]"
              >
                <span className="block">Speak India.</span>
                <span className="block text-violet">Design once.</span>
              </h1>

              <p
                data-gsap="hero-copy"
                className="mt-5 max-w-[46ch] text-lg font-medium text-ink sm:text-xl"
              >
                Your Figma file and codebase, in every Indian script. Real phrasing, local names, valid PINs, and rupee grouping without leaving your workflow.
              </p>

              <div
                data-gsap="hero-copy"
                className="mt-7 flex flex-wrap items-center gap-3"
              >
                <a
                  href={LIPI_LINKS.figmaRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lipi-btn inline-flex h-12 items-center gap-2 rounded-full border-[2.5px] border-ink bg-ink px-5 text-xs font-bold tracking-[0.04em] text-cream uppercase sm:text-sm"
                >
                  <FigmaLogo size={18} weight="bold" aria-hidden="true" />
                  <span>Lipi for Figma</span>
                  <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                </a>
                <a
                  href="#skill"
                  className="lipi-btn inline-flex h-12 items-center gap-2 rounded-full border-[2.5px] border-ink bg-cream px-5 text-xs font-bold tracking-[0.04em] text-ink uppercase sm:text-sm"
                >
                  <TerminalWindow size={18} weight="bold" aria-hidden="true" />
                  <span>Lipi Skill</span>
                </a>
              </div>
            </div>

            <div className="w-full max-w-[560px] justify-self-center lg:justify-self-end">
              <LipiConsole
                bodyColor="#4B1FA6"
                bezelLabel={`${activeLang.codeUpper} · LIVE`}
                screenTheme="cream"
                mascot="hero"
                mascotPriority="high"
                shellRef={heroShellRef}
                dataGsapConsole="hero-console"
                onButtonA={() => stepLanguage(1)}
                onButtonB={() => stepLanguage(-1)}
                buttonALabel="Switch to next language"
                buttonBLabel="Switch to previous language"
                mainAction={{
                  label: `Translate to ${activeLang.name}`,
                  onClick: () => jumpToSwitcher(activeLang.code),
                  tone: 'lime',
                }}
                ariaLive="polite"
              >
                <div ref={heroScreenRef} key={activeLang.code} className="screen-swap-reduced">
                  <p className="font-mono text-xs font-bold tracking-[0.1em] text-violet uppercase">
                    LIVE · {activeLang.name}
                  </p>
                  <p
                    lang={activeLang.code}
                    className={`${activeLang.scriptClass} mt-2 max-w-[16ch] text-[clamp(1.42rem,4.4vw,2.05rem)] leading-[1.22] font-bold text-balance text-ink`}
                  >
                    {activeLang.signInLine}
                  </p>
                  <p className="mt-2 text-base font-medium text-ink/75">
                    was: <span className="font-semibold text-violet">{activeLang.signInWas}</span>
                  </p>
                </div>

                <div
                  className="mt-5 flex flex-wrap gap-2.5"
                  role="group"
                  aria-label="Quick language preview"
                >
                  {HERO_QUICK_CODES.map((code) => {
                    const lang = getLangByCode(code);
                    const isSelected = activeLang.code === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => selectLanguage(code)}
                        aria-pressed={isSelected}
                        aria-label={`${lang.glyph} Preview ${lang.name}`}
                        style={{
                          backgroundColor: isSelected ? lang.color : '#17152A',
                          color: isSelected ? lang.textOnColor : '#FFF1D0',
                        }}
                        className="lipi-keycap min-h-12 min-w-14 cursor-pointer rounded-xl border-[2.5px] border-ink px-3 py-1.5 text-center"
                        data-active={isSelected ? 'true' : 'false'}
                      >
                        <span
                          lang={lang.code}
                          className={`${lang.scriptClass} text-xl font-bold leading-none`}
                        >
                          {lang.glyph}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </LipiConsole>
            </div>
          </div>

          <div className="mx-auto mt-8 flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-2 border-t-2 border-ink pt-3 font-mono text-xs font-semibold text-ink">
            <span>MIT open source, offline first</span>
            <span className="tabular-nums">
              {PHRASEBOOK_STATS.total.toLocaleString('en-IN')} offline phrases, 7 deep packs, 22 scheduled
            </span>
          </div>
        </section>

        {/* Seamless 22-script kinetic ribbon (WCAG pause button) */}
        <ScriptRibbon />

        {/* 02 / PROBLEM ANCHOR (Violet full-bleed, inspired by purple-problem-anchor.png) */}
        <section
          data-band="problem"
          className="focus-on-dark relative overflow-x-clip bg-violet px-4 py-20 text-cream sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          {/* Giant architectural question mark watermark (flat darker violet tone, no gradient) */}
          <span
            aria-hidden="true"
            className="font-display pointer-events-none absolute -top-10 right-16 text-[clamp(14rem,30vw,26rem)] leading-none text-ink/18 select-none"
          >
            ?
          </span>

          <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <h2 className="font-display text-[clamp(3.2rem,8vw,6.4rem)] leading-[0.88] text-cream">
                <span className="block">Your UI speaks</span>
                <span className="block text-lime">English.</span>
              </h2>
              <p className="mt-5 text-2xl font-bold text-cream sm:text-3xl">
                What about everyone else?
              </p>
              <p className="mt-4 max-w-[46ch] text-base text-cream/90 sm:text-lg">
                Most Indian products are mocked up in English first. Then teams scramble after handoff to see how screens wrap, overflow, and actually sound in Malayalam, Hindi, Tamil, or Marathi.
              </p>

              {/* Floating tilted English chips matching purple-problem-anchor */}
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  { text: 'Sign in', rot: '-rotate-2' },
                  { text: 'Add address', rot: 'rotate-2' },
                  { text: 'Track order', rot: '-rotate-1' },
                  { text: 'Checkout', rot: 'rotate-3' },
                ].map((chip) => (
                  <span
                    key={chip.text}
                    data-gsap="float-chip"
                    className={`inline-block rounded-xl border-2 border-ink bg-cream px-4 py-2 text-base font-bold text-ink shadow-console-sm ${chip.rot}`}
                  >
                    {chip.text}
                  </span>
                ))}
              </div>
            </div>

            <div className="w-full max-w-[580px] justify-self-center lg:justify-self-end">
              <LipiConsole
                bodyColor="#FF8A00"
                bezelTextColor="#17152A"
                bezelLabel="EN · WARNING"
                screenTheme="ink"
                mascot="confused"
                mainAction={{
                  label: 'Change language',
                  onClick: () => jumpToSwitcher('hi'),
                  tone: 'cream',
                }}
              >
                <div className="flex items-center justify-center gap-2 rounded-xl border-2 border-marigold bg-violet/30 px-4 py-3 text-center">
                  <Warning size={20} weight="bold" className="shrink-0 text-lime" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold tracking-[0.12em] text-lime uppercase sm:text-sm">
                    English Only Detected
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 text-center text-sm font-bold">
                  <div className="border-2 border-cream/25 bg-ink p-3 text-cream/75 line-through rounded-xl">
                    $1,559.00
                  </div>
                  <div className="border-2 border-cream/25 bg-ink p-3 text-cream/75 line-through rounded-xl">
                    12/24/2026
                  </div>
                  <div className="border-2 border-cream/25 bg-ink p-3 text-cream/75 line-through rounded-xl">
                    John Smith
                  </div>
                  <div className="border-2 border-cream/25 bg-ink p-3 text-cream/75 line-through rounded-xl">
                    Springfield, IL
                  </div>
                </div>

                <p className="mt-5 text-center font-mono text-xs font-bold tracking-[0.1em] text-cream/85 uppercase">
                  Only English? Swap it in one click.
                </p>
              </LipiConsole>
            </div>
          </div>
        </section>

        {/* 03 / PINNED SCROLLTRIGGER HOW IT WORKS (Warm Cream full-bleed) */}
        <section
          id="how"
          data-band="how"
          className="focus-on-light relative scroll-mt-16 overflow-x-clip bg-cream px-4 py-20 text-ink sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="mx-auto w-full max-w-[1400px]">
            <HowItWorksStage onJumpToLab={() => jumpToSwitcher('hi')} />
          </div>
        </section>

        {/* 04 / INTERACTIVE CARTRIDGE CONSOLE LAB (Acid Lime full-bleed) */}
        <section
          id="languages"
          data-band="languages"
          onKeyDown={handleLabSectionKeyDown}
          className="focus-on-light relative scroll-mt-16 overflow-x-clip bg-lime px-4 py-20 text-ink sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="mx-auto w-full max-w-[1400px] space-y-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.2rem)] text-ink">
                  <span className="block">Press a key.</span>
                  <span className="block text-violet">Switch the region.</span>
                </h2>
              </div>
              <p className="max-w-[44ch] text-base font-medium text-balance text-ink sm:text-lg lg:text-right">
                Hindi loads first. Swap languages, shuffle real city seeds, flip Stress mode, or toggle into a live phone preview.
              </p>
            </div>

            {/* Full-width tactile ROM cartridge tab bar */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
              <div
                role="tablist"
                aria-label="Choose an Indian language cartridge"
                className="col-span-2 grid grid-cols-2 gap-2.5 sm:col-span-4 sm:grid-cols-4 lg:col-span-7 lg:grid-cols-7"
              >
                {DEEP_LANGUAGES.map((lang, idx) => {
                  const isSelected = lang.code === activeLang.code;
                  return (
                    <button
                      key={lang.code}
                      ref={(el) => {
                        keycapRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`lang-tab-${lang.code}`}
                      aria-selected={isSelected}
                      aria-controls="switcher-console-screen"
                      tabIndex={isSelected ? 0 : -1}
                      data-active={isSelected ? 'true' : 'false'}
                      onClick={() => selectLanguage(lang.code)}
                      onKeyDown={(e) => handleKeycapKeyDown(e, idx)}
                      style={
                        isSelected
                          ? { backgroundColor: lang.color, color: lang.textOnColor }
                          : undefined
                      }
                      className={`lipi-keycap flex min-h-18 cursor-pointer flex-col items-start justify-between rounded-2xl border-[2.5px] border-ink px-3.5 py-2.5 text-left ${
                        isSelected ? '' : 'bg-cream text-ink'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-1.5">
                        <span
                          lang={lang.code}
                          className={`${lang.scriptClass} text-xl font-bold leading-none`}
                        >
                          {lang.glyph}
                        </span>
                        <span
                          className="inline-block h-3 w-3 rounded-full border-2 border-ink"
                          style={{ backgroundColor: isSelected ? '#FFF1D0' : lang.color }}
                          aria-hidden="true"
                        />
                      </div>
                      <span className="mt-1.5 text-xs font-bold leading-tight">
                        {lang.name}{' '}
                        <span translate="no" className="font-mono text-[11px]">
                          {lang.codeUpper}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <a
                href="#coverage"
                className="lipi-keycap col-span-2 flex min-h-18 flex-col items-start justify-between rounded-2xl border-[2.5px] border-dashed border-ink bg-cream/85 px-3.5 py-2.5 text-left text-ink sm:col-span-4 lg:col-span-1"
              >
                <Plus size={20} weight="bold" aria-hidden="true" />
                <span className="mt-1.5 text-xs font-bold leading-tight">15 more open</span>
              </a>
            </div>

            {/* Full-stage playable handheld console */}
            <LipiConsole
              bodyColor={activeLang.color}
              bezelTextColor={activeLang.textOnColor}
              bezelLabel={`${activeLang.codeUpper} · OFFLINE`}
              ledColor={stressMode ? 'marigold' : 'lime'}
              bezelControls={
                <>
                  <button
                    type="button"
                    onClick={shuffleSeed}
                    aria-label={`Shuffle regional sample data. Current seed ${activeVariant.seed}`}
                    className="lipi-btn inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border-2 border-ink bg-cream px-2.5 font-mono text-[11px] font-semibold text-ink tabular-nums"
                  >
                    <span>#{activeVariant.seed}</span>
                    <ArrowsClockwise size={12} weight="bold" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={toggleStress}
                    aria-pressed={stressMode}
                    aria-label={
                      stressMode
                        ? 'STRESS! mode active, switch to normal'
                        : 'NORMAL mode active, switch to stress test'
                    }
                    className={`lipi-btn inline-flex h-7 cursor-pointer items-center rounded-full border-2 border-ink px-2.5 font-mono text-[11px] font-semibold uppercase ${
                      stressMode ? 'bg-mascot-gold text-ink' : 'bg-ink text-cream'
                    }`}
                  >
                    {stressMode ? 'STRESS!' : 'NORMAL'}
                  </button>
                  <div className="inline-flex rounded-full border-2 border-ink bg-cream p-0.5">
                    <button
                      type="button"
                      onClick={() => toggleLabView('overview')}
                      aria-pressed={labView === 'overview'}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
                        labView === 'overview' ? 'bg-ink text-lime' : 'text-ink'
                      }`}
                    >
                      <SquaresFour size={12} weight="bold" aria-hidden="true" />
                      <span>Grid</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleLabView('phone')}
                      aria-pressed={labView === 'phone'}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
                        labView === 'phone' ? 'bg-ink text-lime' : 'text-ink'
                      }`}
                    >
                      <DeviceMobile size={12} weight="bold" aria-hidden="true" />
                      <span>App UI</span>
                    </button>
                  </div>
                </>
              }
              screenTheme="cream"
              screenId="switcher-console-screen"
              shellRef={switcherShellRef}
              ariaLive="polite"
              onButtonA={() => stepLanguage(1)}
              onButtonB={() => stepLanguage(-1)}
              onDpadLeft={() => stepLanguage(-1)}
              onDpadRight={() => stepLanguage(1)}
              buttonALabel="Next language"
              buttonBLabel="Previous language"
              mainAction={{
                label: stressMode
                  ? `Stress test ${activeLang.name} in Figma`
                  : `Get ${activeLang.name} in Figma`,
                href: LIPI_LINKS.figmaRepo,
                external: true,
                tone: stressMode ? 'gold' : 'ink',
              }}
              footerBar={
                <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-semibold">
                  <span style={{ color: activeLang.textOnColor }}>
                    Active pack: {activeLang.states}
                  </span>
                  <span style={{ color: activeLang.textOnColor }} className="font-mono tabular-nums">
                    {PHRASEBOOK_STATS.total.toLocaleString('en-IN')} phrases, 14 names, 6 cities, valid PINs
                  </span>
                </div>
              }
            >
              <div
                ref={switcherScreenRef}
                key={`${activeLang.code}-${activeVariant.seed}-${stressMode ? 'stress' : 'normal'}-${labView}`}
                role="tabpanel"
                aria-labelledby={`lang-tab-${activeLang.code}`}
                className="screen-swap-reduced"
              >
                {labView === 'overview' ? (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-ink/15 pb-4">
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-xs font-semibold text-ink/65">
                          Section: Home / {activeLang.name}
                          {stressMode ? ' (long-string overflow probe)' : ''}
                        </p>
                        <p
                          lang={activeLang.code}
                          className={`${activeLang.scriptClass} mt-1 text-[clamp(1.6rem,3.4vw,2.5rem)] font-bold leading-[1.18] text-ink`}
                        >
                          {activeLang.signInLine}
                        </p>
                        {stressMode ? (
                          <p
                            lang={activeLang.code}
                            className={`${activeLang.scriptClass} mt-2 rounded-xl border-2 border-ink bg-mascot-gold/35 px-3.5 py-2.5 text-base font-semibold leading-snug text-ink`}
                          >
                            {activeLang.stressText}
                          </p>
                        ) : (
                          <p
                            lang={activeLang.code}
                            className={`${activeLang.scriptClass} mt-1 text-base text-ink/80`}
                          >
                            {activeVariant.sentence}
                          </p>
                        )}
                      </div>
                      <div
                        className="rounded-xl border-2 border-ink px-4 py-2 text-right"
                        style={{
                          backgroundColor: activeLang.color,
                          color: activeLang.textOnColor,
                        }}
                      >
                        <span className="block font-mono text-[11px] font-semibold">
                          Price
                        </span>
                        <span className="font-mono text-2xl font-bold tabular-nums">
                          {activeLang.price}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {[
                          { k: 'Pay now', v: activeLang.labels.payNow },
                          { k: 'Free delivery', v: activeLang.labels.freeDelivery },
                          { k: 'Enter OTP', v: activeLang.labels.enterOtp },
                          { k: 'Order placed', v: activeLang.labels.orderPlaced },
                        ].map((item) => (
                          <div
                            key={item.k}
                            className="border-b-2 border-ink/15 py-2"
                          >
                            <p className="font-mono text-[11px] font-bold text-ink/60 uppercase">
                              {item.k}
                            </p>
                            <p
                              lang={activeLang.code}
                              className={`${activeLang.scriptClass} mt-0.5 text-lg font-bold leading-snug text-ink`}
                            >
                              {item.v}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-col justify-between gap-4 rounded-2xl border-2 border-ink bg-ink p-4 text-cream">
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-cream font-mono text-sm font-bold"
                            style={{
                              backgroundColor: activeLang.color,
                              color: activeLang.textOnColor,
                            }}
                            aria-hidden="true"
                          >
                            {activeVariant.initials}
                          </span>
                          <div className="min-w-0">
                            <p
                              lang={activeLang.code}
                              className={`${activeLang.scriptClass} truncate text-base font-bold text-cream`}
                            >
                              {activeVariant.personName}
                            </p>
                            <p className="font-mono text-xs text-lime tabular-nums">
                              {activeVariant.phone}
                            </p>
                            <p className="truncate font-mono text-xs text-cream/85">
                              {activeVariant.upi}
                            </p>
                          </div>
                        </div>

                        <div className="border-t border-cream/20 pt-3">
                          <p
                            lang={activeLang.code}
                            className={`${activeLang.scriptClass} text-sm font-bold text-cream`}
                          >
                            {activeVariant.address.line}
                          </p>
                          <p
                            lang={activeLang.code}
                            className={`${activeLang.scriptClass} text-xs text-cream/80`}
                          >
                            {activeVariant.address.area}, {activeVariant.address.city},{' '}
                            {activeVariant.address.state}{' '}
                            <span className="font-mono font-bold text-lime tabular-nums">
                              {activeVariant.address.pin}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t-2 border-ink/10 pt-3">
                      <span className="font-mono text-xs font-bold text-ink/65 uppercase">
                        Real localities:
                      </span>
                      {activeLang.localitiesSample.map((loc) => (
                        <span
                          key={loc}
                          lang={activeLang.code}
                          className={`${activeLang.scriptClass} rounded-full border-2 border-ink bg-lime/45 px-3 py-0.5 text-sm font-bold text-ink`}
                        >
                          {loc}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Real miniature localized Indian mobile app screen preview */
                  <div className="mx-auto max-w-[360px] rounded-3xl border-[3px] border-ink bg-ink p-3 text-cream shadow-console-sm">
                    <div className="mx-auto mb-2.5 h-1.5 w-16 rounded-full bg-cream/25" aria-hidden="true" />
                    <div className="space-y-3 rounded-2xl bg-cream p-4 text-ink">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          lang={activeLang.code}
                          className={`${activeLang.scriptClass} text-sm font-bold text-ink`}
                        >
                          {activeLang.sampleWord}
                        </span>
                        <span
                          className="rounded-full border border-ink px-2 py-0.5 font-mono text-[10px] font-bold"
                          style={{ backgroundColor: activeLang.color, color: activeLang.textOnColor }}
                        >
                          {activeLang.codeUpper}
                        </span>
                      </div>
                      <p
                        lang={activeLang.code}
                        className={`${activeLang.scriptClass} text-lg font-bold leading-snug text-ink`}
                      >
                        {stressMode ? activeLang.stressText : activeLang.labels.orderPlaced}
                      </p>
                      <div className="rounded-xl border-2 border-ink/15 bg-lime/30 p-3 text-xs">
                        <p className="font-mono font-bold text-ink/65 uppercase">
                          <span lang={activeLang.code} className={activeLang.scriptClass}>
                            {activeLang.labels.deliveryAddress}
                          </span>
                        </p>
                        <p lang={activeLang.code} className={`${activeLang.scriptClass} mt-1 font-bold`}>
                          {activeVariant.address.line}, {activeVariant.address.city}{' '}
                          <span className="font-mono tabular-nums">{activeVariant.address.pin}</span>
                        </p>
                      </div>
                      <div className="flex items-center justify-between border-t border-ink/15 pt-2.5 font-mono text-sm font-bold">
                        <span lang={activeLang.code} className={`${activeLang.scriptClass} text-xs font-bold`}>
                          {activeLang.labels.freeDelivery}
                        </span>
                        <span className="tabular-nums">{activeLang.price}</span>
                      </div>
                      <div
                        className="rounded-xl border-2 border-ink px-3 py-2 text-center text-sm font-bold"
                        style={{ backgroundColor: activeLang.color, color: activeLang.textOnColor }}
                      >
                        <span lang={activeLang.code} className={activeLang.scriptClass}>
                          {activeLang.labels.trackOrder}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </LipiConsole>

            <p className="hidden items-center justify-end gap-4 font-mono text-[11px] font-bold text-ink/75 uppercase sm:flex">
              <span>
                <kbd className="rounded border border-ink bg-cream px-1.5 py-0.5 text-ink">←</kbd>{' '}
                <kbd className="rounded border border-ink bg-cream px-1.5 py-0.5 text-ink">→</kbd>{' '}
                Switch language
              </span>
              <span>
                <kbd className="rounded border border-ink bg-cream px-1.5 py-0.5 text-ink">R</kbd>{' '}
                Shuffle seed
              </span>
              <span>
                <kbd className="rounded border border-ink bg-cream px-1.5 py-0.5 text-ink">S</kbd>{' '}
                Toggle Stress!
              </span>
            </p>
          </div>
        </section>

        {/* 05 / BEFORE-AFTER WIPE CURTAIN + UNBOXED HONEST LIMITS (Warm Cream full-bleed) */}
        <section
          id="localisation"
          data-band="localisation"
          className="focus-on-light relative scroll-mt-16 overflow-x-clip bg-cream px-4 py-20 text-ink sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="mx-auto w-full max-w-[1400px] space-y-10">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.2rem)] text-ink">
                  <span className="block">Not translation.</span>
                  <span className="block text-violet">Localisation.</span>
                </h2>
                <p className="mt-3 max-w-[56ch] text-base text-ink/85 sm:text-lg">
                  Drag to compare a generic checkout screen against a localised Indian one with real PIN, day-first date, +91 mobile, UPI ID, and lakh-crore rupee grouping.
                </p>
              </div>

              <div className="flex flex-wrap gap-2" aria-label="Compare region example">
                {(['hi', 'ml', 'ta'] as DeepLangCode[]).map((code) => {
                  const l = getLangByCode(code);
                  const active = activeLang.code === code;
                  const cityEn = code === 'hi' ? 'Delhi' : code === 'ml' ? 'Kochi' : 'Chennai';
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => selectLanguage(code)}
                      aria-pressed={active}
                      className={`lipi-btn h-10 cursor-pointer rounded-full border-2 border-ink px-4 text-xs font-semibold ${
                        active ? 'bg-ink text-lime' : 'bg-cream text-ink'
                      }`}
                    >
                      {l.name}: {cityEn}
                    </button>
                  );
                })}
              </div>
            </div>

            <LocaliseWipe activeLang={activeLang} activeVariant={activeVariant} />

            {/* Kept loanwords */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-sm font-bold text-ink">
                Loanwords kept as Indian apps say them:
              </span>
              {KEPT_LOANWORDS.map((word) => (
                <span
                  key={word}
                  translate="no"
                  className="rounded-lg border-2 border-ink bg-lime px-2.5 py-1 font-mono text-xs font-bold text-ink"
                >
                  {word}
                </span>
              ))}
            </div>

            <IndianFormatLab />
          </div>
        </section>

        {/* Honest Limits full-bleed Ink typographic spec ledger */}
        <section
          aria-labelledby="honest-limits-heading"
          className="focus-on-dark overflow-x-clip bg-ink px-4 py-16 text-cream sm:px-8 sm:py-20 lg:px-12"
        >
          <div className="mx-auto w-full max-w-[1400px] space-y-8">
            <div className="border-b-2 border-cream/20 pb-6">
              <h3
                id="honest-limits-heading"
                className="font-display text-[clamp(2.2rem,5vw,3.8rem)] text-cream"
              >
                Built on a phrasebook, <span className="text-lime">not AI claims</span>
              </h3>
              <p className="mt-3 max-w-[74ch] text-base text-cream/85">
                Offline phrasebook of {PHRASEBOOK_STATS.total.toLocaleString('en-IN')} entries across {PHRASEBOOK_STATS.categories} categories in Lipi for Figma ({PHRASEBOOK_STATS.skillSynced} synced to Lipi Skill). No AI translation claim; optional{' '}
                <span className="whitespace-nowrap">user-key</span> AI is roadmap only.
              </p>
            </div>

            {/* Asymmetric confidence breakdown: 1,028 leads, tiers sit quieter alongside */}
            <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="font-display text-7xl text-cream tabular-nums sm:text-8xl">
                  {PHRASEBOOK_STATS.total.toLocaleString('en-IN')}
                </p>
                <p className="mt-2.5 font-mono text-xs font-semibold text-cream/70">
                  Total entries across {PHRASEBOOK_STATS.categories} categories
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4 border-t border-cream/20 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                <div>
                  <p className="font-display text-3xl text-mascot-green tabular-nums sm:text-4xl">
                    {PHRASEBOOK_STATS.standard}
                  </p>
                  <p className="mt-1 text-xs font-medium text-cream/75">Standard</p>
                </div>
                <div>
                  <p className="font-display text-3xl text-mascot-gold tabular-nums sm:text-4xl">
                    {PHRASEBOOK_STATS.good}
                  </p>
                  <p className="mt-1 text-xs font-medium text-cream/75">Good</p>
                </div>
                <div>
                  <p className="font-display text-3xl text-marigold tabular-nums sm:text-4xl">
                    {PHRASEBOOK_STATS.needsReview}
                  </p>
                  <p className="mt-1 text-xs font-medium text-cream/75">Needs review</p>
                </div>
              </div>
            </div>

            {/* Confidence breakdown bar */}
            <div className="flex h-3 w-full overflow-hidden rounded-full border-2 border-cream/35">
              <div
                className="bg-mascot-green"
                style={{ width: `${(PHRASEBOOK_STATS.standard / PHRASEBOOK_STATS.total) * 100}%` }}
              />
              <div
                className="bg-mascot-gold"
                style={{ width: `${(PHRASEBOOK_STATS.good / PHRASEBOOK_STATS.total) * 100}%` }}
              />
              <div
                className="bg-marigold"
                style={{ width: `${(PHRASEBOOK_STATS.needsReview / PHRASEBOOK_STATS.total) * 100}%` }}
              />
            </div>

            {/* Live needs-review sample row */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-cream/20 pt-5 text-sm">
              <p className="text-cream/90">
                <span className="font-mono text-xs font-semibold text-marigold">
                  Needs review ({activeLang.name}):
                </span>{' '}
                <span lang={activeLang.code} className={`${activeLang.scriptClass} font-bold text-cream`}>
                  {activeLang.reviewSample.text}
                </span>{' '}
                <span className="text-cream/65">(“{activeLang.reviewSample.en}”)</span>
              </p>
              <a
                href={LIPI_LINKS.nativeReviewIssues}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-lime underline underline-offset-4"
              >
                <span>Help review phrases</span>
                <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
              </a>
            </div>

            <PhrasebookExplorer activeLang={activeLang} />
          </div>
        </section>

        {/* 06 / ASYMMETRIC TWO PRODUCTS SHOWCASE (Violet full-bleed) */}
        <section
          data-band="products"
          className="focus-on-dark relative overflow-x-clip bg-violet px-4 py-20 text-cream sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="mx-auto w-full max-w-[1400px] space-y-20">
            <div>
              <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.2rem)] text-cream">
                <span className="block">Two products.</span>
                <span className="block text-lime">One pet.</span>
              </h2>
            </div>

            {/* Row 1: Lipi for Figma (editorial copy left, interactive MAP/LIB/LOG console right) */}
            <div
              id="figma"
              className="grid scroll-mt-24 grid-cols-1 items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14"
            >
              <div>
                <p className="text-xs font-semibold text-lime">
                  Designers, Figma desktop plugin
                </p>
                <h3 className="mt-2 font-display text-[clamp(2.2rem,4.5vw,3.4rem)] text-cream">
                  Lipi for Figma
                </h3>
                <p className="mt-4 max-w-[44ch] text-base text-cream/90 sm:text-lg">
                  Clone selected English screens into a dedicated section like “Home / Hindi” with zero network access. Lock layers in MAP, save brand copy in LIB, and fix snug frames in LOG.
                </p>
                <p className="mt-4 text-sm font-semibold text-lime">
                  Offline, MIT licensed, with Stress test and Restore.
                </p>
              </div>
              <FigmaMiniLab />
            </div>

            {/* Row 2: Lipi Skill (flipped: live interactive terminal console left, copy right) */}
            <div
              id="skill"
              className="grid scroll-mt-24 grid-cols-1 items-center gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:gap-14"
            >
              <div className="order-2 lg:order-1">
                <SkillTerminal />
              </div>
              <div className="order-1 lg:order-2">
                <p className="text-xs font-semibold text-lime">
                  Developers, Claude Code and SKILL.md
                </p>
                <h3 className="mt-2 font-display text-[clamp(2.2rem,4.5vw,3.4rem)] text-cream">
                  Lipi Skill
                </h3>
                <p className="mt-4 max-w-[44ch] text-base text-cream/90 sm:text-lg">
                  Audit a real app for Indian readiness or root your i18n JSON files without breaking keys or placeholders. Every example in the terminal comes straight from the repo’s sample Kerala grocery audit.
                </p>
                <p className="mt-4 text-sm font-semibold text-lime">
                  No API key, no server, and placeholder checks included.
                </p>
              </div>
            </div>

            <RealPluginGallery />
          </div>
        </section>

        {/* 07 / 22-SCRIPT COVERAGE WALL (Warm Cream full-bleed) */}
        <section
          id="coverage"
          data-band="coverage"
          className="focus-on-light relative scroll-mt-16 overflow-x-clip bg-cream px-4 py-20 text-ink sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="mx-auto w-full max-w-[1400px]">
            <CoverageWall onSelectDeepLang={jumpToSwitcher} />
          </div>
        </section>

        {/* 08 / EDITORIAL HAIRLINE CONTRIBUTE LEDGER (Acid Lime full-bleed) */}
        <section
          id="contribute"
          data-band="contribute"
          className="focus-on-light relative scroll-mt-16 overflow-x-clip bg-lime px-4 py-20 text-ink sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="mx-auto w-full max-w-[1400px] space-y-10">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
              <div>
                <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.2rem)] text-ink">
                  <span className="block">Speak it?</span>
                  <span className="block text-violet">Ship it.</span>
                </h2>
              </div>
              <p className="max-w-[44ch] text-base font-medium text-ink sm:text-lg lg:justify-self-end lg:text-right">
                India is not one locale. Native speakers decide how every phrase should sound. Start with one phrase or claim a scheduled pack.
              </p>
            </div>

            <div className="divide-y-[2.5px] divide-ink border-y-[2.5px] border-ink">
              {CONTRIBUTE_ROWS.map((row) => (
                <a
                  key={row.num}
                  href={row.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-1 items-center gap-4 py-6 text-ink transition-colors duration-150 hover:bg-ink/6 sm:grid-cols-[64px_1fr_auto] sm:px-3"
                >
                  <span className="font-mono text-sm font-semibold text-violet tabular-nums">
                    {row.num}
                  </span>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
                    <span className="font-display text-3xl text-ink sm:min-w-72 sm:text-4xl">
                      {row.title}
                    </span>
                    <span className="max-w-[44ch] text-base text-ink/85">{row.detail}</span>
                  </div>
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold">
                    <span
                      translate="no"
                      className="rounded-full border-2 border-ink bg-cream px-2.5 py-0.5 text-ink"
                    >
                      {row.label}
                    </span>
                    <ArrowUpRight
                      size={18}
                      weight="bold"
                      className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              ))}
            </div>

            <p className="text-sm font-semibold text-ink">
              Also contributing to the Figma plugin?{' '}
              <a
                href={LIPI_LINKS.figmaContributing}
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet underline decoration-2 underline-offset-4"
              >
                Read lipi-figma CONTRIBUTING.md
              </a>
            </p>
          </div>
        </section>

        {/* 09 / GRAND FINALE POSTER (Ink full-bleed) */}
        <section
          data-band="cta"
          className="focus-on-dark relative overflow-x-clip bg-ink px-4 py-20 text-cream sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="mx-auto w-full max-w-[1160px] space-y-10 text-center">
            <div>
              <h2 className="font-display text-[clamp(3.6rem,9.5vw,7.8rem)] leading-[0.86] text-cream">
                <span className="block">Every script.</span>
                <span className="block text-lime">One file.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-[48ch] text-lg text-cream/85">
                No subscriptions, no tracking, no API keys required. Start in Figma or root your codebase today.
              </p>
            </div>

            <div className="mx-auto w-full max-w-[680px] text-left">
              <LipiConsole
                bodyColor="#FF8A00"
                bezelTextColor="#17152A"
                bezelLabel="ALL · OPEN SOURCE"
                screenTheme="ink"
                shadowVariant="lime"
                mascot="celebrating"
                mainAction={{
                  label: 'Try Lipi free',
                  href: LIPI_LINKS.figmaRepo,
                  external: true,
                  tone: 'lime',
                }}
              >
                <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                  {DEEP_LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => jumpToSwitcher(lang.code)}
                      style={{
                        backgroundColor: lang.color,
                        color: lang.textOnColor,
                      }}
                      className="lipi-keycap flex min-h-18 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-ink p-2 text-center"
                    >
                      <span
                        lang={lang.code}
                        className={`${lang.scriptClass} text-xl font-bold leading-none sm:text-2xl`}
                      >
                        {lang.glyph}
                      </span>
                      <span className="mt-1 font-mono text-[11px] font-semibold">
                        {lang.name}
                      </span>
                    </button>
                  ))}
                  <a
                    href="#coverage"
                    className="lipi-keycap flex min-h-18 flex-col items-center justify-center rounded-xl border-2 border-cream/70 bg-cream p-2 text-center text-ink"
                  >
                    <Plus size={20} weight="bold" aria-hidden="true" />
                    <span className="mt-1 font-mono text-[11px] font-semibold">More</span>
                  </a>
                </div>
              </LipiConsole>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={LIPI_LINKS.figmaRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="lipi-btn lipi-btn-lime-shadow inline-flex h-12 items-center gap-2 rounded-full border-[2.5px] border-lime bg-lime px-5 text-sm font-bold tracking-[0.04em] text-ink uppercase"
              >
                <FigmaLogo size={18} weight="bold" aria-hidden="true" />
                <span>Lipi for Figma</span>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
              <a
                href={LIPI_LINKS.skillRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="lipi-btn inline-flex h-12 items-center gap-2 rounded-full border-[2.5px] border-cream bg-ink px-5 text-sm font-bold tracking-[0.04em] text-cream uppercase"
              >
                <GithubLogo size={18} weight="bold" aria-hidden="true" />
                <span>Lipi Skill</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="focus-on-dark border-t-[3px] border-lime bg-ink text-cream">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}icons/icon-128.png`}
              width={40}
              height={40}
              alt="Lipi icon"
              className="h-10 w-10 rounded-lg border-2 border-lime"
            />
            <div>
              <p
                translate="no"
                className="font-mono text-sm font-bold tracking-[0.12em] text-lime uppercase"
              >
                Lipi by Pixel Culture
              </p>
              <p className="text-sm text-cream/80">
                One design, every script. MIT License.{' '}
                <span className="text-cream/65">
                  Site by{' '}
                  <a
                    href="https://github.com/devag7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-cream/30 underline-offset-4 hover:text-cream hover:decoration-cream"
                  >
                    devag7
                  </a>
                  .
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
            <a
              href={LIPI_LINKS.figmaRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream underline decoration-cream/40 underline-offset-4 hover:text-lime hover:decoration-lime"
            >
              Lipi for Figma
            </a>
            <a
              href={LIPI_LINKS.skillRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream underline decoration-cream/40 underline-offset-4 hover:text-lime hover:decoration-lime"
            >
              Lipi Skill
            </a>
            <a
              href={LIPI_LINKS.org}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream underline decoration-cream/40 underline-offset-4 hover:text-lime hover:decoration-lime"
            >
              Pixel Culture
            </a>
            <a
              href={LIPI_LINKS.figmaCreatives}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream underline decoration-cream/40 underline-offset-4 hover:text-lime hover:decoration-lime"
            >
              Figma Launch File
            </a>
            <a
              href={LIPI_LINKS.supportEmail}
              className="text-lime underline decoration-lime/60 underline-offset-4 hover:text-cream"
            >
              {LIPI_LINKS.supportAddress}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
