# BRIEF.md

## One line
A cinematic scroll that takes the visitor from the sky into a flat, with an AI Concierge that talks to them and moves the site to the home they describe.

## Why it exists
- Showcase piece: proves scroll animation, AI integration and lead automation in one site.
- Sellable template for builders, agents and developers: setup [YOUR PRICE] + monthly [YOUR PRICE].
- Demo only. Fictional project, labeled "Demo project".

## Audience
Home buyers (25-45), 2BHK/3BHK, budget conscious, mobile first, India market, prices in INR.
Buyer of the template: local property dealers, small builders, channel partners.

## Problem, solution, result (copy spine)
- Problem: buyers scroll listing grids, get lost, enquire late. Dealers miss most enquiries.
- Solution: a site that shows the home and answers instantly, then books the visit.
- Result: [RESULT PLACEHOLDER, fill after first real client].

## Chapters (v2, approved 2026-12-06)
| # | Chapter | Job | Scroll animation | Asset |
|---|---|---|---|---|
| 1 | Sky | Hook, promise | Clouds part, camera descends, headline lines reveal | Frame sequence A1 |
| 2 | Tower | Show the building and floors | Camera pushes to tower, floors split (exploded view), floor labels appear | Frame sequence A2 + floor layer images A5 |
| 3 | Inside | Arrive and walk the home | Balcony glass opens, one continuous walk-through scrub, room labels as mono tags | Frame sequence A3+A4 (one video) |
| 4 | Day/Night | Emotional proof | Scroll drives time 07:00 / 18:30 / 22:00, stills blend, light overlay moves; slider for manual control | Stills A6 (day, dusk, night) |
| 5 | Neighbourhood | Convenience proof | Drawn area map, routes draw on scroll, pins appear with [DISTANCE] | SVG map (no Mapbox in v1) |
| 6 | Concierge + Units | Convert | Unit-type tabs filtered by chat, floors glow, camera flies to unit | units.json |
| 7 | Visit | Book | Form + sticky bar, confirmation | none |

EMI calculator sits inside chapter 6 as a small tool.

## AI Concierge
Name on UI: Concierge. Persona: calm, precise, short replies, matches user language (English, Hindi, Hinglish), no emojis.

Flow: understand need, ask one question at a time (budget, BHK, area, possession, facing), search, show up to 3 unit cards, move the site, qualify, take name and phone, book visit.

Tools (typed):
- search_units(filters) returns matching units from units.json.
- focus_unit(unit_id) emits a UI event: glow floor, fly camera, open unit card.
- save_lead(name, phone, unit_id, budget, timeline, notes) scored HOT / WARM / COLD server side, sent to webhook.
- book_visit(name, phone, slot) writes to Google Calendar via webhook or Apps Script.

UI events are streamed as typed JSON next to text, e.g. {"type":"focus_unit","unit_id":"T1-12-03"}. Client maps events to GSAP actions. Unknown event types are ignored.

Guards: never invent price, area or availability. Unknown answer: team will confirm and ask for phone. Off-topic: one-line redirect. Admit being an AI if asked.

Lead scoring: HOT = phone + unit or budget + visit within 14 days. WARM = phone + budget. COLD = rest.

## Data (units.json)
Fields: id, tower, floor, bhk, area_sqft, facing, price_inr, possession, status, hero_image, demo (true).
All sample values are flagged demo:true and shown with a "Sample listing" badge. Real data replaces them per client.

## Admin panel (v2 of site, phase 7)
Password protected. Leads table (Hot/Warm/Cold), chat transcripts, human handover (opens WhatsApp with summary), export CSV.

## References to study in Phase 1
Find 3 sites: one scroll-driven architecture/real-estate story, one automotive or product scroll-reveal, one strong AI-chat-integrated site. For each write 3 takeaways (layout, motion, copy). Do not copy. Save in BRIEF.md under "Reference notes".

## Reference notes
Studied 2026-12-06. Takeaways only, nothing copied.

### R1 findrealestate.com (scroll-driven real-estate hero)
- Layout: hero is one building floating on a cloud bed, headline above it. Single subject, huge type, nothing else on screen.
- Motion: scroll pushes into the building, then the wordmark becomes a mask with the building showing through the letters. One idea per pinned screen.
- Copy: grey-to-ink word fill on long statements makes reading feel driven by scroll. Weak spot: after the hero it drops into stock photos and generic cards. Lesson: the cinematic quality must hold till the CTA, not only the hero.

### R2 zorge9.estate/penthouses (dark-luxury residence)
- Layout: full-bleed interiors, small uppercase body text in a corner, big title bottom-right. Calm, editorial, lots of empty space.
- Story device: a "daily schedule" (07:00 ...) that sells the home hour by hour. Matches our Day/Night chapter.
- Conversion: location as a short list of nearby places (park, school, sport, restaurants) and unit types as tabs (Studio / 1BR / 2BR / 3BR / Penthouse) with area ranges. Weak spot: heavy preloader and locked scroll, felt slow. Lesson: poster frame first, never block scroll.

### R3 apple.com/airpods-pro (product scroll-reveal)
- Layout: one sentence per pinned screen, very large type, everything else removed. Local sticky sub-nav with one Buy button.
- Motion: sticky containers + scroll-synced media, loaded lazily per section. Text appears only after media settles.
- Copy: short, confident lines ("Take a closer look."). Proof comes from the visual, not from adjectives.

### R4 AI-chat site
Skipped as a separate reference. Concierge pattern comes from our BRIEF tools (typed UI events). Will validate UX in Phase 2 boards.

### Chapter changes (approved 2026-12-06, applied in Chapters v2)
1. Merge 3 Entry + 4 Inside into one continuous sequence (balcony opens, walk-through). Saves one frame set, keeps the budget safe.
2. Day/Night: scroll drives the time (07:00 / 18:30 / 22:00 labels), slider stays as manual control. Idea from R2, our own form.
3. Neighbourhood: drop Mapbox globe in v1. Use a drawn map of the area with pins + [DISTANCE] placeholders that draw on scroll. No token, no 1 MB map library, faster load.
4. Units: unit-type tabs (2 BHK / 3 BHK) with [AREA RANGE]; Concierge filters the same tabs.
5. Long statements use grey-to-ink word fill on scroll (R1), one per chapter max.
6. Mobile: sticky bottom bar (Call / WhatsApp / Book) + thin chapter progress line on top, like R3's local nav.

## Copy skeleton (placeholders)
- Hero: "Your next address, one scroll away." / sub: [ONE LINE ABOUT THE PROJECT]
- Tower: "[NUMBER] floors. [NUMBER] homes. Pick the light you wake up to."
- Inside: "Walk in before you visit."
- Day/Night: "Same home. Every hour of the day."
- Neighbourhood: "Ten minutes to everything that matters." (verify real distances per client)
- Concierge: "Tell me what you need. I will find it and show you."
- CTA: "Book a site visit"
Facts, distances, prices stay as [PLACEHOLDER] until the client provides them.

## Out of scope for v1
Three.js, payments, multi-tower, user accounts, WhatsApp API.
