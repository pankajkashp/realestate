# HANDOFF.md

## Decisions (final unless I change them)
- Project: fictional real-estate scroll site + AI Concierge that controls the site. Not a typical listings portal.
- Codename TOWER, UI name MVP · Most Valuable Property (renamed from AMBREL on 2026-12-07; lib/site.ts).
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
Phase 0 approved. Phase 1 approved (Chapters v2). Phase 2 approved. Phase 3 pipeline built and approved; real assets pending (see ASSETS.md). Phase 4 approved (layout, real frames pending). Phase 5 approved. Phase 6 built (2026-12-06): Concierge + Units + EMI + Visit. 25/25 chat tests pass on offline provider; real LLM + Sheet pending owner keys.
- Assets: S1-S3 keyframes + V1 sky video in (2026-12-07), sky frames live (2.03 MB desktop / 1.42 MB mobile, mobile cropped). V1 has a small tool watermark bottom-right: replace with a clean export before launch. Next: S4, V2.
- 2026-12-07: S4 + V2 tower in (44/36 frames). Frames crossfade between neighbours; Tower overlaps Sky (FrameSection `overlap`) for a seamless handoff; frame URLs versioned per export. User confirmed smooth. V1 + V2 both carry a tool watermark: clean export before launch.
- 2026-12-07: S5 living + day/dusk/night in (daynight 0.28 / 0.11 MB, verified in browser).
- 2026-12-07: V3 inside in. User parts kept as a34-inside/part1.mp4 + part2.mp4; desktop.mp4 = part1 0-5.5s + 0.3s xfade + part2 (12.2s). 96/72 frames. Room tags 0 / 0.26 / 0.57 / 0.8. Inside overlaps Tower; Tower layers fade out at the end so balcony hands off. User says all videos are clean (no watermark), spot-checked. frames.mjs now decodes only the frames it keeps (disk was full once). Budget 8.24/10 desktop, 4.69/6 mobile.
- 2026-12-07: Layers 2-top / 3-middle / 4-bottom in (16:9, navy bg, stack into one tower). Shown object-contain at own width with side fade mask. All site assets now real. Budget 8.54/10 desktop, 4.80/6 mobile. Next: Phase 7 (admin panel, mobile pass).
- Next 16.5 + React 19 + Tailwind 4 + GSAP 3 + Lenis 1. Git repo in project folder, .gitignore ready.
- Tokens: DESIGN.md tables -> scripts/tokens.mjs -> app/tokens.css + lib/tokens.ts (runs on dev/build).
- Fixed in Phase 2: focus ring uses --focus (ink on sand, amber on dusk/ink). Amber never as text on sand.
- Frames: npm run frames (scripts/frames.mjs + frames.config.json) -> public/frames, public/img, lib/media.manifest.json. FrameSection/FrameCanvas in components/frames. Test page /lab.
- Chapters in components/chapters (Sky, Tower, Inside), copy in lib/story.ts, theme arc via useThemeShift (stable start/end refs only, else tweens get recreated).
- Day/Night paints root theme vars while pinned (header stays readable), resets to night on leave. Map data in lib/story.ts (area), generic until a sector is given.
- Chat: lib/chat (llm.ts picks gemini / openai-compatible / offline by env; offline rules work with no key). API /api/chat (NDJSON stream of text + typed ui events), /api/visit. Guards: per-IP 20/10min, CHAT_DAILY_CAP, 300 tokens, number guard (lib/chat/guard.ts). Leads -> LEAD_WEBHOOK_URL (integrations/apps-script) else .data/leads.jsonl. Tests: npm run test:chat.
- UI kit in components/ui (Button, Chip, Tag, UnitCard, StickyBar, ConciergePanel, Icon), reused in later phases.
- 2026-12-07 fixes from user review: global ScrollTrigger.refresh on body height change; reveals and map draw use IntersectionObserver (Visit was blank in Brave). Day/Night 420svh with holds at 07:00 / 18:30 / 22:00. Inside statement now overlays the last walk frame (portion 0.78, 520svh), separate black section removed. Tower 520svh, portion 0.42, layers start joined then split, 25svh each. Area map rebuilt: blocks, parks, labelled pins, expressway label, home label, compass; draws once on enter.
- 2026-12-07 polish: preloader (tower floors light as first 12 sky frames load, 1.1-3.5 s, CSS fallback hide at 5 s), favicon + apple icon from tokens (app/icon.tsx). Chat renamed AMBREL AI (spark avatar, quick-reply chips, typing dots). lib/chat/scope.ts answers off-topic and injection server-side without calling the LLM; prompt scope tightened; 28/28 chat tests. Removed /boards, /lab, WordFill, lib/chapters, lib/contrast, test-media script; reference keyframes, inside part files and test layers moved to Trash.
- 2026-12-07: Building breakdown moved out of Tower into its own chapter Floors (components/chapters/Floors.tsx, after Inside, 360svh, copy in lib/story.ts floors). Tower is now video only (280svh) so Sky > Tower > Balcony > Inside runs unbroken. Floors: joined tower splits, ruler 01-03, amber connector, big numeral, body, fact tags, progress tabs, See homes CTA. Preloader redrawn as a line drawing of the tower whose windows light up, then fades.
- 2026-12-07: Brand renamed AMBREL -> MVP (Most Valuable Property): site.fullName, header lockup, hero lockup, preloader, footer, title, chat (MVP AI), map label. Preloader now sits on the first sky frame (clouds) with ink line drawing, so it dissolves straight into the hero.

### 2026-12-07 · Neighbourhood + Homes redesign
- Neighbourhood: proximity compass. MVP centre, 3 time rings ([TIME]), 5 places by icon. Scroll lights one place at a time (amber line + note); rows clickable. Mobile shows one place card. AreaMap.tsx removed.
- Homes: tower picker (20 floors x 4 homes, lit = matches, amber = selected, dashed = booked), size chips, budget slider, facing + sort, result count, compact rows, selected-home panel with EMI hint, "Ask about it" (concierge:ask event) and "Book a visit". UnitCard.tsx removed. EMI calculator stays below.

### 2026-12-07 · Placeholders filled
- Location set to Sector 150, Noida (fictional builder "MVP Developers"). Rates from 2026 portal averages (~Rs 12,000–13,500 / sq ft).
- data/units.json: 80 sample homes (20 floors x 4). 01 East 2BHK 1180, 02 North 2BHK 1215, 03 NE 3BHK 1580, 04 West 3BHK 1650. Rs 12,000/sq ft + Rs 60 per floor + facing premium. 44 available, rest booked/on-hold. Possession Dec 2027. All demo:true.
- Story copy: 20 floors / 80 homes, floor ranges, amenities, drive times (Expressway 3 min, schools 5, metro Sector 148 8, hospitals 15, malls 15).
- Footer: "RERA details shared at site visit" (no fake RERA id). Phone / WhatsApp still from env.
- Chat prompt knows amenities and drive times; tests updated, 28/28.

### 2026-12-07 · AI key live + README
- getProvider reads LLM_API_KEY (or XAI/GROK/GROQ_API_KEY), picks xAI for xai- keys, else Groq. On 404 model_not_found it lists /models and picks an available one (Groq now: openai/gpt-oss-120b). Failures log status + reason and fall back to offline.
- Free Groq tier hits 429 during the burst test run; offline fallback covers it. 27–28/28 with live AI.
- README.md added.
