# MVP · Most Valuable Property

A cinematic, scroll-driven website for a fictional residential tower in Sector 150, Noida. As you scroll, the camera starts in the clouds, drops down to the tower, moves onto a balcony and walks through the home. An AI assistant, **MVP AI**, finds homes for the visitor and controls the page.

> Demo project. The brand, builder and every listing are fictional. Prices are estimates based on 2026 Sector 150 asking rates (about ₹12,000–13,500 per sq ft). Every home is marked as a sample listing.

## What is inside

| Section | What it does |
|---|---|
| Preloader | Draws the tower in line art while the first frames load, then lights up its windows |
| Sky → Tower → Inside | Scroll-scrubbed WebP frame sequences on canvas, cross-faded so each section hands off smoothly to the next |
| The building | Three parts of the tower separate as you scroll: upper, middle, lower and podium |
| Day / Night | One room shown in morning, golden-hour and night light, controlled by a time slider |
| Neighbourhood | A proximity compass with expressway, schools, metro, hospitals and malls, plus drive times |
| Homes | A tower picker (20 floors × 4 homes), filters for size, budget, facing and sort, a selected-home panel and an EMI estimate |
| Visit | A site-visit booking form |
| MVP AI | A chat assistant that finds homes, moves the tower to them, saves leads and books visits |

## Tech

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4, with design tokens generated from `DESIGN.md`
- GSAP ScrollTrigger + Lenis smooth scroll
- A chat module that works with any provider: Groq, xAI Grok, Gemini, or an offline rule engine

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment

| Key | Needed | What it does |
|---|---|---|
| `LLM_API_KEY` | for AI chat | Groq key (`gsk_…`) or xAI key (`xai-…`). The provider is detected from the key prefix |
| `LLM_PROVIDER` | optional | `openai` (Groq / xAI / any OpenAI-compatible API) or `gemini` |
| `LLM_MODEL` | optional | Overrides the model. If the model is missing, an available one is picked automatically |
| `LLM_BASE_URL` | optional | Any OpenAI-compatible endpoint |
| `GEMINI_API_KEY` | optional | Use Gemini instead |
| `CHAT_DAILY_CAP` | optional | Global daily message cap (default 500) |
| `LEAD_WEBHOOK_URL` / `LEAD_WEBHOOK_SECRET` | optional | Sends leads and visits to Google Sheets. See `integrations/apps-script/SETUP.md` |
| `NEXT_PUBLIC_PHONE` / `NEXT_PUBLIC_WHATSAPP` | optional | Numbers for the Call and WhatsApp buttons |

With no key, the assistant runs on the offline rule engine: BHK, budget, facing, leads and visits still work. If the AI provider fails or hits a rate limit, chat falls back to offline automatically.

## Chat guards

- The API key stays on the server only.
- Rate limit of 20 requests per 10 minutes per IP, a daily cap, and a maximum of 300 output tokens.
- Prices, areas and availability come only from `data/units.json`. Any money figure the model invents is replaced with a safe line.
- Scope guard: off-topic questions and prompt-injection attempts get a fixed reply before the model is called.
- The model controls the page only through typed tool results, never raw HTML or JS.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server (also regenerates tokens) |
| `npm run build` / `npm start` | Production build and serve |
| `npm run lint` | ESLint |
| `npm run frames` | Turns videos in `assets-src/` into WebP frame sequences (needs ffmpeg) |
| `npm run test:chat` | 28 chat tests against the running dev server |

## Project files

| File | Holds |
|---|---|
| `DESIGN.md` | All design tokens: colours, type, spacing, motion |
| `BRIEF.md` | Concept and the job of each section |
| `ASSETS.md` / `PROMPTS.md` | How the images and videos were made |
| `HANDOFF.md` | Decisions and status log |
| `data/units.json` | The 80 sample homes |
| `lib/story.ts` | All page copy |

## Media budget

Frame sequences fit the budget: desktop about 8.5 MB (limit 10), mobile about 4.8 MB (limit 6). Each sequence shows its poster frame first and lazy-loads the rest. With `prefers-reduced-motion`, the page shows end frames instead of animation.
