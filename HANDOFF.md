# HANDOFF.md

## Decisions (final unless I change them)
- Project: fictional real-estate scroll site + AI Concierge that controls the site. Not a typical listings portal.
- Codename TOWER, UI name AMBREL (fictional, swappable from one config).
- Stack and rules: see CLAUDE.md. Fresh project, no NOIR&GLOSS dependency.
- Design: DESIGN.md tokens (sand / ink / dusk / amber, Instrument Serif + Schibsted Grotesk + DM Mono). Tokens are generated from DESIGN.md into app/tokens.css by scripts/tokens.mjs.
- v1 uses frame-sequences. No Three.js. No Mapbox in v1 (drawn SVG map).
- Chapters v2: 7 chapters, Entry merged into Inside (see BRIEF.md).
- Chatbot: own module in this project, provider via env (default Gemini Flash).
- Market: Noida sample data (demo:true).
- Storage: Google Sheet via Apps Script (leads, transcripts, visits). Admin reads from it.
- Git: Claude inits repo + .gitignore, owner pushes.
- Lead alerts: Google Apps Script webhook to Sheet + email.

## Open questions (answer before the phase shown)
| Question | Needed by |
|---|---|
| LLM key (Gemini) | Phase 6 |
| Owner WhatsApp number for handover | Phase 7 |

## Phase plan
| Phase | Claude does | I make | Done when |
|---|---|---|---|
| 0 Setup | Project scaffold, tokens wired | Paste 8 points, create files in root | Dev server runs, tokens only, screenshot |
| 1 References + concept | 3 references, takeaways, chapter tweaks | Approve | BRIEF.md updated and approved |
| 2 Design system + canvas | Boards for tokens, components, 8 chapters desktop + mobile | Approve | Contrast numbers shown, boards approved |
| 3 Assets | Frame export script + FrameCanvas | Generate A1-A6 | Frames inside budget (10 / 6 MB) |
| 4 Chapters 1-3 (Sky, Tower, Inside) | Build with real frames | Review | Smooth scrub, desktop + mobile screenshots, checklist passed |
| 5 Chapters 4-5 | Day/night, drawn map | Review | Time scrub + slider work, pins draw |
| 6 Concierge | Tools, UI events, leads, limits | Set keys, deploy Apps Script | 25 test chats pass, lead lands in Sheet + email |
| 7 Admin + mobile | Admin panel, sticky bar, EMI | Review | Mobile-first check passed |
| 8 Ship | Perf, SEO, deploy notes, demo script | Deploy on Vercel | Live link, Lighthouse report, demo video |

## My manual tasks (everything else is Claude's)
1. Generate A1-A6 assets (desktop + mobile).
2. Get Gemini key, set Vercel env.
3. Deploy the Apps Script.
4. Push to GitHub.
5. Approve each phase.

## Status
Phase 0 approved. Phase 1 approved (Chapters v2). Phase 2 approved. Phase 3 pipeline built and approved; real assets pending (see ASSETS.md). Phase 4 built on placeholder frames (2026-12-06), waiting for review + real frames.
- Next 16.5 + React 19 + Tailwind 4 + GSAP 3 + Lenis 1. Git repo in project folder, .gitignore ready.
- Tokens: DESIGN.md tables -> scripts/tokens.mjs -> app/tokens.css + lib/tokens.ts (runs on dev/build).
- Fixed in Phase 2: focus ring uses --focus (ink on sand, amber on dusk/ink). Amber never as text on sand.
- Frames: npm run frames (scripts/frames.mjs + frames.config.json) -> public/frames, public/img, lib/media.manifest.json. FrameSection/FrameCanvas in components/frames. Test page /lab.
- Chapters in components/chapters (Sky, Tower, Inside), copy in lib/story.ts, theme arc via useThemeShift (stable start/end refs only, else tweens get recreated).
- UI kit in components/ui (Button, Chip, Tag, UnitCard, StickyBar, ConciergePanel, Icon), reused in later phases.
