import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, CopySimple, SelectionAll } from '@phosphor-icons/react';
import { LipiConsole } from './LipiConsole';
import { playKeyClick } from '../lib/synthSfx';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface HowStep {
  num: '01' | '02' | '03';
  title: string;
  body: string;
  bezel: string;
  bodyColor: string;
  bezelText: string;
  actionLabel: string;
}

const STEPS: HowStep[] = [
  {
    num: '01',
    title: 'Select your English frames',
    body: 'Highlight one screen or an entire flow on your Figma canvas. Lipi reads fonts, fills, sizes, and Auto-Layout rules right from the master layers.',
    bezel: '01 · SELECT',
    bodyColor: '#4B1FA6',
    bezelText: '#FFF1D0',
    actionLabel: 'Next: pick language',
  },
  {
    num: '02',
    title: 'Pick a language, Hindi first',
    body: 'Choose from 7 deep packs, switch between Normal and Stress mode to probe overflow, and lock a deterministic seed like #42 for team QA.',
    bezel: '02 · CHOOSE HI',
    bodyColor: '#E8910C',
    bezelText: '#17152A',
    actionLabel: 'Next: clone & localise',
  },
  {
    num: '03',
    title: 'Get a full local copy',
    body: 'Lipi clones your selection into a dedicated section named “Home / Hindi”. Original English frames stay completely untouched.',
    bezel: '03 · CLONED',
    bodyColor: '#2E7D4F',
    bezelText: '#FFF1D0',
    actionLabel: 'Try the live console lab',
  },
];

interface HowItWorksStageProps {
  onJumpToLab: () => void;
}

export function HowItWorksStage({ onJumpToLab }: HowItWorksStageProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const screenInnerRef = useRef<HTMLDivElement | null>(null);

  const current = STEPS[stepIdx];

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const triggers = gsap.utils.toArray<HTMLElement>('[data-how-step]');
        triggers.forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 56%',
            end: 'bottom 44%',
            onEnter: () => setStepIdx(idx),
            onEnterBack: () => setStepIdx(idx),
          });
        });
      });

      return () => mm.revert();
    },
    { scope: stageRef }
  );

  const activateStep = contextSafe((idx: number) => {
    playKeyClick('press');
    setStepIdx(idx);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.requestAnimationFrame(() => {
        if (screenInnerRef.current) {
          gsap.fromTo(
            screenInnerRef.current,
            { opacity: 0.25, y: 8 },
            { opacity: 1, y: 0, duration: 0.26, ease: 'power3.out', clearProps: 'transform,opacity' }
          );
        }
      });
    }
  });

  const handleAction = () => {
    if (stepIdx < 2) {
      activateStep(stepIdx + 1);
    } else {
      playKeyClick('snap');
      onJumpToLab();
    }
  };

  return (
    <div ref={stageRef} className="grid grid-cols-1 gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-14">
      {/* Left rail: desktop scroll-driven steps, mobile clickable switcher */}
      <div>
        <h2 className="font-display text-[clamp(3rem,6.8vw,5.4rem)] text-ink">
          <span className="block">Duplicate.</span>
          <span className="block text-violet">Translate.</span>
          <span className="block">Done.</span>
        </h2>
        <p className="mt-4 max-w-[40ch] text-lg font-medium text-ink/85">
          Original frames stay untouched.
        </p>

        {/* Mobile/Tablet compact step tabs */}
        <div
          role="tablist"
          aria-label="How Lipi works steps"
          className="mt-6 grid grid-cols-3 gap-2 lg:hidden"
        >
          {STEPS.map((s, idx) => {
            const active = idx === stepIdx;
            return (
              <button
                key={s.num}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => activateStep(idx)}
                className={`lipi-btn h-11 cursor-pointer rounded-xl border-2 border-ink px-2 text-center font-mono text-xs font-semibold ${
                  active ? 'bg-violet text-cream' : 'bg-cream text-ink'
                }`}
              >
                {idx + 1}. {s.title.split(' ')[0]}
              </button>
            );
          })}
        </div>

        {/* Desktop vertical scroll steps (active highlights + clickable) */}
        <ol className="mt-8 hidden space-y-6 lg:block">
          {STEPS.map((s, idx) => {
            const active = idx === stepIdx;
            return (
              <li
                key={s.num}
                data-how-step={s.num}
                className="flex min-h-52 items-center"
              >
                <button
                  type="button"
                  onClick={() => activateStep(idx)}
                  aria-current={active ? 'step' : undefined}
                  className={`w-full cursor-pointer border-l-[5px] py-4 pl-6 text-left transition-colors duration-200 ${
                    active
                      ? 'border-violet text-ink'
                      : 'border-ink/20 text-ink/70 hover:border-ink/45 hover:text-ink'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      active ? 'text-violet' : 'text-ink/70'
                    }`}
                  >
                    Step {idx + 1}
                  </span>
                  <span className="mt-1 block text-2xl font-bold leading-snug">{s.title}</span>
                  <span className="mt-2 block max-w-[40ch] text-base leading-relaxed">
                    {s.body}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Active step detail copy on mobile */}
        <p className="mt-4 border-l-4 border-violet pl-4 text-base text-ink/85 lg:hidden">
          {current.body}
        </p>
      </div>

      {/* Right sticky pinned single console */}
      <div className="lg:sticky lg:top-24">
        <LipiConsole
          bodyColor={current.bodyColor}
          bezelTextColor={current.bezelText}
          bezelLabel={current.bezel}
          screenTheme="cream"
          mascot="explaining"
          dataGsapConsole="how-console"
          mainAction={{
            label: current.actionLabel,
            onClick: handleAction,
            tone: 'lime',
          }}
        >
          <div ref={screenInnerRef} key={stepIdx} className="screen-swap-reduced min-h-64 sm:min-h-72">
            {stepIdx === 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet">
                    <SelectionAll size={16} weight="bold" aria-hidden="true" />
                    Figma canvas, 2 frames selected
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-ink/60">
                    Originals
                  </span>
                </div>

                <div className="relative grid grid-cols-2 gap-4 rounded-2xl border-[2.5px] border-violet bg-violet/8 p-4">
                  {/* Selection corner handles */}
                  <span aria-hidden="true" className="absolute -top-1.5 -left-1.5 h-3 w-3 border-2 border-violet bg-cream" />
                  <span aria-hidden="true" className="absolute -top-1.5 -right-1.5 h-3 w-3 border-2 border-violet bg-cream" />
                  <span aria-hidden="true" className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-2 border-violet bg-cream" />
                  <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-2 border-violet bg-cream" />

                  <div className="rounded-xl border-2 border-ink bg-cream p-3">
                    <p className="font-mono text-[10px] font-bold text-violet uppercase">Home</p>
                    <div className="mt-2 h-2.5 w-16 rounded-sm bg-ink/80" />
                    <div className="mt-1.5 h-2 w-24 rounded-sm bg-ink/25" />
                    <div className="mt-4 rounded-lg bg-ink px-2 py-1.5 text-center font-mono text-[10px] font-bold text-cream">
                      Sign in
                    </div>
                  </div>

                  <div className="rounded-xl border-2 border-ink bg-cream p-3">
                    <p className="font-mono text-[10px] font-bold text-violet uppercase">Checkout</p>
                    <div className="mt-2 h-2.5 w-14 rounded-sm bg-ink/80" />
                    <div className="mt-1.5 h-2 w-20 rounded-sm bg-ink/25" />
                    <div className="mt-4 rounded-lg bg-lime px-2 py-1.5 text-center font-mono text-[10px] font-bold text-ink">
                      Pay now
                    </div>
                  </div>
                </div>

                <p className="font-mono text-xs font-bold text-ink/75">
                  Reads master fontName, fontSize, fills, and Auto-Layout padding.
                </p>
              </div>
            )}

            {stepIdx === 1 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink">
                    Target script: Hindi default
                  </span>
                  <span className="rounded-full border-2 border-ink bg-cream px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink tabular-nums">
                    #42 Normal
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2.5">
                  {[
                    { g: 'हि', n: 'Hindi', c: '#E8910C', t: '#17152A', active: true },
                    { g: 'മ', n: 'ML', c: '#2E7D4F', t: '#FFF1D0', active: false },
                    { g: 'த', n: 'TA', c: '#C73E2C', t: '#FFF1D0', active: false },
                    { g: 'తె', n: 'TE', c: '#0E7C7B', t: '#FFFFFF', active: false },
                    { g: 'ಕ', n: 'KN', c: '#C9A227', t: '#17152A', active: false },
                    { g: 'বা', n: 'BN', c: '#7B5EA7', t: '#FFF1D0', active: false },
                    { g: 'म', n: 'MR', c: '#E86A17', t: '#17152A', active: false },
                    { g: '+', n: 'More', c: '#FFF1D0', t: '#17152A', active: false },
                  ].map((k) => (
                    <div
                      key={k.n}
                      style={k.active ? { backgroundColor: k.c, color: k.t } : undefined}
                      className={`rounded-xl border-2 border-ink p-2.5 text-center ${
                        k.active ? 'shadow-console-sm' : 'bg-ink text-cream'
                      }`}
                    >
                      <span className="script-hi block text-lg font-bold leading-none">{k.g}</span>
                      <span className="mt-1 block font-mono text-[10px] font-bold uppercase">
                        {k.n}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-ink bg-lime/40 px-3.5 py-2.5">
                  <span className="font-mono text-xs font-semibold text-ink">
                    1,028 offline phrases, 0 network requests
                  </span>
                  <Check size={16} weight="bold" className="text-ink" aria-hidden="true" />
                </div>
              </div>
            )}

            {stepIdx === 2 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-mascot-dark">
                    <CopySimple size={16} weight="bold" aria-hidden="true" />
                    Section created: “Home / Hindi”
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-ink/60">
                    Untouched ← Cloned
                  </span>
                </div>

                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5 sm:gap-3">
                  <div className="rounded-xl border-2 border-ink/45 bg-cream p-3">
                    <p className="font-mono text-[11px] font-semibold text-ink/65">
                      Original (EN)
                    </p>
                    <p className="mt-2 text-sm font-bold text-ink">Sign in</p>
                    <p className="mt-1 text-xs text-ink/70">Bengaluru 560001</p>
                    <p className="mt-2 font-mono text-xs font-bold text-ink/80">$1,559.00</p>
                  </div>

                  <ArrowRight size={22} weight="bold" className="text-mascot-dark" aria-hidden="true" />

                  <div className="rounded-xl border-[2.5px] border-ink bg-lang-hi p-3 text-ink shadow-console-sm">
                    <p className="font-mono text-[11px] font-semibold">Clone (HI)</p>
                    <p lang="hi" className="script-hi mt-2 text-sm font-bold">
                      साइन इन करें
                    </p>
                    <p lang="hi" className="script-hi mt-1 text-xs font-semibold">
                      रोहिणी, दिल्ली 110085
                    </p>
                    <p className="mt-2 font-mono text-xs font-bold tabular-nums">₹1,29,999</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border-2 border-ink bg-cream px-2.5 py-1 font-mono text-[11px] font-bold text-ink">
                    Originals intact
                  </span>
                  <span className="rounded-full border-2 border-ink bg-lime px-2.5 py-1 font-mono text-[11px] font-bold text-ink">
                    Unknowns → needs-review
                  </span>
                </div>
              </div>
            )}
          </div>
        </LipiConsole>
      </div>
    </div>
  );
}
