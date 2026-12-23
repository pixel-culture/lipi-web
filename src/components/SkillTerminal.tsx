import { useState } from 'react';
import { TerminalWindow } from '@phosphor-icons/react';
import { CopyButton } from './CopyButton';
import { LipiConsole } from './LipiConsole';
import { LIPI_LINKS } from '../data/lipiData';
import { playKeyClick } from '../lib/synthSfx';

type TerminalTab = 'install' | 'audit' | 'root';

export function SkillTerminal() {
  const [tab, setTab] = useState<TerminalTab>('audit');

  const switchTab = (next: TerminalTab) => {
    playKeyClick('tick');
    setTab(next);
  };

  return (
    <div className="w-full">
      <LipiConsole
        compact
        bodyColor="#C5FF45"
        bezelTextColor="#17152A"
        bezelLabel="SKILL · MIT"
        screenTheme="ink"
        mainAction={{
          label: 'Open lipi-skill on GitHub',
          href: LIPI_LINKS.skillRepo,
          external: true,
          tone: 'ink',
        }}
      >
        <div className="min-h-80 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-cream/15 pb-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-lime">
                <TerminalWindow size={15} weight="bold" aria-hidden="true" />
                For developers and agents
              </p>
              <h3 className="mt-0.5 text-xl font-bold text-cream">Lipi Skill</h3>
            </div>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Lipi Skill mode examples">
              {[
                { id: 'install' as const, label: 'Install' },
                { id: 'audit' as const, label: 'Audit' },
                { id: 'root' as const, label: 'Root' },
              ].map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => switchTab(item.id)}
                    className={`h-8 cursor-pointer rounded-full border-2 px-3 font-mono text-xs font-semibold transition-colors duration-150 ${
                      active
                        ? 'border-lime bg-lime text-ink'
                        : 'border-cream/30 bg-transparent text-cream hover:border-lime'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {tab === 'install' && (
            <div className="space-y-4">
              <p className="text-sm text-cream/85">
                Works with Claude Code and any agent that reads{' '}
                <code translate="no" className="font-mono text-lime">SKILL.md</code>. No API key, no server.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-lime bg-ink p-3">
                <code
                  id="cmd-install"
                  translate="no"
                  className="min-w-0 flex-1 overflow-x-auto font-mono text-sm font-bold text-lime"
                >
                  npx skills add pixel-culture/lipi-skill
                </code>
                <CopyButton
                  targetId="cmd-install"
                  label="Copy"
                  ariaLabel="Copy Lipi Skill install command"
                  variant="lime"
                />
              </div>
              <p className="font-mono text-xs text-cream/70">
                Or copy <span translate="no" className="text-cream">skills/lipi</span> into your agent skills folder.
              </p>
            </div>
          )}

          {tab === 'audit' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-lime/60 bg-violet/30 px-3 py-2">
                <code id="cmd-audit" translate="no" className="min-w-0 flex-1 font-mono text-xs text-lime">
                  /lipi audit, target: Kerala, Malayalam, tier 2 cities
                </code>
                <CopyButton
                  targetId="cmd-audit"
                  label="Copy"
                  ariaLabel="Copy Lipi audit example command"
                  variant="lime"
                />
              </div>

              <div className="space-y-2 border-t border-cream/20 pt-3 font-mono text-xs leading-relaxed">
                <p className="text-cream/75">
                  Source: <span className="text-cream">examples/sample-app/en.json</span> (nothing edited)
                </p>
                <p className="text-base font-bold text-marigold tabular-nums">
                  Readiness score: 38/100
                </p>
                <ul className="space-y-1.5 text-cream/90">
                  <li>1. <span className="text-lime">sample_name</span>: "John Smith" → Kerala name (<span lang="ml" className="script-ml">അരവിന്ദ് മേനോൻ</span>)</li>
                  <li>2. <span className="text-lime">sample_address</span>: US ZIP → Kerala 6-digit PIN (<span className="tabular-nums">695004</span>)</li>
                  <li>3. <span className="text-lime">price</span>: "$12.99" → rupees (<span className="tabular-nums">₹499</span> / <span className="tabular-nums">₹1,299</span>)</li>
                  <li>4. <span className="text-lime">delivery_by</span>: 12/24/2026 → day first (<span className="tabular-nums">24/12/2026</span>)</li>
                  <li>5. <span className="text-lime">promo</span>: Thanksgiving turkey → Onam / Vishu offer</li>
                </ul>
              </div>
            </div>
          )}

          {tab === 'root' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-lime/60 bg-violet/30 px-3 py-2">
                <code id="cmd-root" translate="no" className="min-w-0 flex-1 font-mono text-xs text-lime">
                  /lipi root, target: Tamil Nadu, Tamil
                </code>
                <CopyButton
                  targetId="cmd-root"
                  label="Copy"
                  ariaLabel="Copy Lipi root example command"
                  variant="lime"
                />
              </div>

              <div className="space-y-1.5 rounded-xl border border-cream/20 bg-cream/5 p-3 font-mono text-xs">
                <p className="text-cream/65">Sample diff: en.json → ml.json (keys + {`{name}`} intact)</p>
                <p className="text-marigold">- "welcome": "Welcome back, {`{name}`}!"</p>
                <p className="text-lime">+ "welcome": "<span lang="ml" className="script-ml">സ്വാഗതം, {`{name}`}!</span>"</p>
                <p className="mt-1.5 text-marigold">- "delivery_by": "Delivery by 12/24/2026"</p>
                <p className="text-lime">+ "delivery_by": "<span lang="ml" className="script-ml">24/12/2026-നകം ഡെലിവറി</span>"</p>
                <p className="mt-1.5 text-marigold">- "headline": "Thanksgiving blowout: turkey..."</p>
                <p className="text-lime">+ "headline": "<span lang="ml" className="script-ml">ഓണാഘോഷ ഓഫർ: 50% വരെ ഇളവ്</span>"</p>
              </div>
              <p className="font-mono text-[11px] text-cream/70">
                Placeholder guard: <span translate="no" className="text-cream">check_placeholders.py</span> passes.
              </p>
            </div>
          )}
        </div>
      </LipiConsole>
    </div>
  );
}
