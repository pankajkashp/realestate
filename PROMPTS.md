# PROMPTS.md

## Asset prompts (I generate with an AI image/video tool)
Step-by-step version with exact files, keyframes and folders: see ASSETS.md (follow that one).

Common: cinematic, natural light, photoreal architectural visualization, no people, no text, no logos, no brand names, same tower design in every shot. Generate desktop 16:9 and mobile 9:16 versions. Keep reference image from A2 and reuse it for consistency.

A1 Sky descent (video 6-8s)
"Slow cinematic camera descent through soft morning clouds, a modern slender residential tower revealed below, warm sunrise light, subtle haze, smooth steady motion, no cuts."

A2 Tower approach (video 6-8s)
"Smooth forward push toward a modern residential tower with warm glass facade and balconies, golden hour, low wide lens, slight upward tilt, no cuts, no people."

A3+A4 are now ONE continuous video (8-12s): balcony doors open, then walk-through. Generate A3 first, then extend from its last frame.

A3 Balcony entry (video 5-6s)
"Camera moves toward a balcony with floor-to-ceiling glass doors that slide open, continues into a bright living room, soft warm light, smooth steady motion."

A4 Walk-through (video 8-10s)
"Slow steady walk-through of a modern 2BHK apartment: living room, open kitchen, bedroom with window light, minimal furniture, warm neutral palette, no people, no text."

A5 Tower floor layers (images)
"Clean render of the same tower on a plain dark background, 5 views: full tower, top third, middle third, bottom third, single floor slab, isometric, soft studio light."

A6 Day/Night stills (3 images, identical framing)
"Same living room, same camera, balcony view: (1) midday bright sun, (2) golden-hour dusk warm light, (3) night with warm interior lamps and city lights outside."

Frame export (give to Claude Code in Phase 3):
"Write a Node script using ffmpeg-static + sharp (no terminal steps for me beyond one command shown at the end) that converts each video into WebP frame sequences. Desktop 1280w q55, mobile 720w q50, N frames evenly sampled, names frame-0001.webp. Print total MB per chapter and total vs budget (desktop 10 MB, mobile 6 MB)."

## Build prompts (paste one phase at a time)

B0 Setup
"Read CLAUDE.md, HANDOFF.md, DESIGN.md, BRIEF.md. Create Next.js App Router + TS + Tailwind project, wire DESIGN.md tokens into tailwind theme and CSS variables, next/font for the 3 fonts, Lenis + GSAP ScrollTrigger provider. No content yet. Report in 15 lines + screenshot."

B1 References and concept lock
"Find 3 references per BRIEF.md. Write takeaways into BRIEF.md under Reference notes. Propose any change to chapters in max 10 lines. Wait for approval."

B2 Design system and canvas
"Create the design canvas boards: type scale, color pairs with contrast numbers, buttons, chips, cards, sticky mobile bar, concierge panel, chapters 1-8 desktop + mobile wireframes with motion notes. Wait for approval."

B3 Assets pipeline
"Build the frame export script and a FrameCanvas component (canvas scrub, poster first, lazy load, reduced-motion end frame, desktop/mobile sets). Test with placeholder frames. Report sizes."

B4 Chapters 1-3
"Build chapters 1-3 per BRIEF.md with real frames. Theme tween from DESIGN.md. Playwright screenshots desktop + mobile. Run acceptance checklist."

B5 Chapters 4-6
"Build chapters 4-6: walk-through scrub, day/night slider with sunlight overlay, Mapbox globe to city with pins. Env: NEXT_PUBLIC_MAPBOX_TOKEN. Checklist."

B6 Concierge
"Reuse the shared chat module. Add tools search_units, focus_unit, save_lead, book_visit. Stream text + typed UI events. Client maps events to GSAP: glow floor, fly camera, open unit card. Create units.json (demo:true). Rate limit + daily cap per CLAUDE.md. Test 25 conversations including injection and off-topic. Report."

B7 Admin and mobile
"Admin panel (leads table, transcripts, handover, CSV), sticky mobile bar, EMI calculator, mobile-specific layouts. Checklist."

B8 Ship
"Lighthouse, bundle and frame budgets, reduced-motion pass, SEO meta, Vercel deploy steps, env checklist, 60-second demo script, screenshots for portfolio and Fiverr gig."
