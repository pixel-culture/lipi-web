# Lipi Web (`lipi-web`)

Marketing website for **Lipi by Pixel Culture** (*One design, every script.*).

Built from the Lipi brand kit with live phrasebook, regional identity, sample audit output, and scheduled-language data grounded directly in:
- https://github.com/pixel-culture/lipi-figma
- https://github.com/not-krishna/lipi-skill

## Stack
- Vite 8 + React 19 + TypeScript (strict)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- GSAP 3 + `@gsap/react` (`ScrollTrigger`, `gsap.matchMedia()`, `gsap.quickTo`)
- `@phosphor-icons/react`
- Zero-dependency Web Audio tactile keycap SFX (muted by default, toggled via `Sound` in the header)
- Google Fonts: Anton, DM Sans, Anek Devanagari, Noto Sans scripts (Malayalam, Tamil, Telugu, Kannada, Bengali, Gujarati, Gurmukhi, Oriya, Arabic, Ol Chiki)

## Commands
```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm build
pnpm preview
```

## Key Interactive Features
- **Hero**: live Hindi default console with quick language keycaps and subtle desktop pointer tilt
- **ScriptRibbon**: 22-script seamless marquee with WCAG pause/play control and ISO `lang` + `<bdi dir="rtl">` RTL support
- **HowItWorksStage**: sticky single `<LipiConsole />` morphing live through selection, language pick, and frame clone steps
- **Interactive Cartridge Lab (`#languages`)**: 7 deep-pack cartridges, `#42`/`#17`/`#89` real seed shuffle, `NORMAL`/`STRESS!` overflow mode, `Grid` vs `App UI` preview, working D-pad and `B`/`A` buttons, keyboard shortcuts (`Arrow` keys, `R`, `S`), URL sync (`?lang=ml`)
- **LocaliseWipe (`#localisation`)**: draggable + keyboard-accessible `clip-path` checkout comparison slider with persistent `Before` / `After` corner tags, plus live **IndianFormatLab** (`lipi-figma/src/lib/format.ts` lakh/crore grouping and 6-digit PIN validator) and asymmetric Honest Limits ledger (`1,028` leading, `702` / `282` / `44` quieter alongside; notes `614` synced to Lipi Skill)
- **PhrasebookExplorer**: lazy-loaded (76 KB gz dynamic chunk, 0 KB on initial load), live-searchable **all 1,028 real entries from `lipi-figma` across 21 categories and 7 languages** with `Needs review only (44)` filter linking directly to GitHub
- **FigmaMiniLab (`#figma`)**: interactive `MAP` / `LIB` / `LOG` hardware tab preview
- **SkillTerminal (`#skill`)**: interactive `Install` / `Audit` / `Root` console backed by the real Kerala sample app audit (`38/100`) and `en.json` -> `ml.json` diff
- **RealPluginGallery**: 5 actual shipping Lipi for Figma screenshots (`Hindi console` first/default, `Malayalam`, `Tamil Stress!`, `MAP overrides`, `LOG report`), optimized to WebP (~196 KB total)
- **CoverageWall (`#coverage`)**: filterable 22 scheduled language matrix (`All 22` / `7 deep live` / `15 open`) with ISO `lang` + `<bdi dir="rtl">` RTL support and interactive inline drawer to inspect and claim any of the 15 planned packs

## Quality & Standards
- **Lighthouse (desktop & mobile):** Accessibility **100**, Best Practices **100**, SEO **100**, Agentic Browsing **75**
- Valid `public/robots.txt` and `public/llms.txt` (linked via `<link rel="alternate">`)
- Social preview (`public/og-image.png`, 1200x630) generated directly from the finished hero
- Strict palette: Violet `#4B1FA6`, Acid lime `#C5FF45`, Warm cream `#FFF1D0`, Ink `#17152A`, Marigold `#FF8A00`, plus the 7 language colours
- Zero em dashes or en dashes anywhere in copy
- Honest claims only: 1,028 offline phrasebook entries in Lipi for Figma across 21 categories (702 standard, 282 good, 44 needs native review; 1,028 currently synced to Lipi Skill), zero network access, no AI translation claim

## License
MIT License. Built for [Pixel Culture](https://github.com/pixel-culture). Site by [not-krishna](https://github.com/not-krishna).
