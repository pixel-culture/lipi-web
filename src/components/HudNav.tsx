import { useState } from 'react';
import { GithubLogo, List, SpeakerHigh, SpeakerSlash, X } from '@phosphor-icons/react';
import { playKeyClick } from '../lib/synthSfx';

const NAV_LINKS = [
  { id: 'how', label: 'How', href: '#how' },
  { id: 'languages', label: 'Lab', href: '#languages' },
  { id: 'localisation', label: 'Compare', href: '#localisation' },
  { id: 'figma', label: 'Figma', href: '#figma' },
  { id: 'skill', label: 'Skill', href: '#skill' },
  { id: 'contribute', label: 'Contribute', href: '#contribute' },
];

interface HudNavProps {
  activeSectionId: string;
  sfxOn: boolean;
  onToggleSfx: () => void;
}

export function HudNav({
  activeSectionId,
  sfxOn,
  onToggleSfx,
}: HudNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="focus-on-light sticky top-0 z-40 border-b-2 border-ink bg-lime">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10"
      >
        <a
          href="#top"
          translate="no"
          onClick={() => playKeyClick('tick')}
          className="lipi-btn inline-flex h-10 items-center gap-2 rounded-full border-2 border-ink bg-ink px-3.5 text-sm font-semibold text-cream"
        >
          <img
            src="https://pixelculture.in/buddies/lipi/icons/icon-128.png"
            width={20}
            height={20}
            alt="Lipi logo"
            aria-hidden="true"
            className="h-5 w-5 rounded border border-cream/30"
          />
          <span>Lipi</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSectionId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => playKeyClick('tick')}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 ${
                  isActive ? 'bg-ink text-lime' : 'text-ink hover:bg-ink/10'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          <button
            type="button"
            onClick={onToggleSfx}
            aria-pressed={sfxOn}
            aria-label={sfxOn ? 'Sound on, mute keycap clicks' : 'Sound off, enable keycap clicks'}
            title={sfxOn ? 'Keycap sound on' : 'Keycap sound off'}
            className={`ml-2 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border-2 border-ink px-3 text-xs font-semibold transition-colors duration-150 ${
              sfxOn ? 'bg-violet text-cream' : 'bg-cream text-ink hover:bg-ink/10'
            }`}
          >
            {sfxOn ? (
              <SpeakerHigh size={14} weight="bold" aria-hidden="true" />
            ) : (
              <SpeakerSlash size={14} weight="bold" aria-hidden="true" />
            )}
            <span>Sound</span>
          </button>

          <a
            href="https://github.com/pixel-culture"
            target="_blank"
            rel="noopener noreferrer"
            className="lipi-btn ml-1.5 inline-flex h-10 items-center gap-1.5 rounded-full border-2 border-ink bg-cream px-4 text-sm font-semibold text-ink"
          >
            <GithubLogo size={16} weight="bold" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleSfx}
            aria-pressed={sfxOn}
            aria-label={sfxOn ? 'Sound on, mute keycap clicks' : 'Sound off, enable keycap clicks'}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-ink ${
              sfxOn ? 'bg-violet text-cream' : 'bg-cream text-ink'
            }`}
          >
            {sfxOn ? (
              <SpeakerHigh size={16} weight="bold" aria-hidden="true" />
            ) : (
              <SpeakerSlash size={16} weight="bold" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lipi-btn inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-cream text-ink"
          >
            {menuOpen ? (
              <X size={18} weight="bold" aria-hidden="true" />
            ) : (
              <List size={18} weight="bold" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Scrubbed scroll progress rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[3px] w-full overflow-hidden bg-ink/15"
      >
        <div
          id="hud-scroll-progress"
          className="hud-progress h-full w-full bg-violet"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t-2 border-ink bg-cream p-4 md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  playKeyClick('tick');
                  setMenuOpen(false);
                }}
                className="rounded-xl border-2 border-ink bg-lime px-4 py-2.5 text-center text-sm font-semibold text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="https://github.com/pixel-culture"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border-2 border-ink bg-ink px-4 text-sm font-semibold text-cream"
          >
            <GithubLogo size={16} weight="bold" aria-hidden="true" />
            <span>pixel-culture on GitHub</span>
          </a>
        </div>
      )}
    </header>
  );
}
