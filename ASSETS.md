# ASSETS.md (owner guide, Phase 3)

Goal: make A1-A6 so the site has its own cinematic visuals. Prompts are in PROMPTS.md.

## Tools (pick one of each, check their current plan and terms)
- Image: Midjourney, Ideogram, ChatGPT image, Gemini image (Nano Banana), Firefly.
- Video (image-to-video with start + end frame): Kling, Runway, Google Veo (Flow), Hailuo, Luma.
- Watermark on output = not usable. Commercial use must be allowed in your plan.

## Rules for every file
- No people, no text, no logos, no readable signs.
- Video: 1080p or more, 24-30 fps, 6-10 s, one slow steady move, no cuts.
- Two versions: desktop 16:9 and mobile 9:16. If mobile is missing, the script centre-crops desktop (works, but worse).

## Step by step
1. Master tower image (most important). Generate the tower once with the A2 prompt, 16:9 and 9:16. Pick the best. Save it as your reference. Every other asset starts from this image so the building looks the same everywhere.
2. A1 Sky. Image-to-video. Start frame: clouds only (generate it). End frame: master tower from high above. Prompt: A1.
3. A2 Tower. Start frame: last frame of A1. End frame: close view of one balcony of the same tower. Prompt: A2.
4. A3+A4 Inside (one video). Start frame: last frame of A2. First make the balcony doors open (A3 prompt), then use the tool's "extend" to continue into the walk-through (A4 prompt). Export as one file.
5. A5 Floor layers. From the master image, use image edit to make 5 views on plain dark background (A5 prompt).
6. A6 Day/Night. Make one living room still (balcony view). Then edit the same image 3 times: midday, dusk, night. Framing must not move.

Tip: last frame of one video = first frame of the next. That makes the scroll feel like one continuous camera.

## Where to put files (folder is git-ignored)
```
assets-src/
  a1-sky/desktop.mp4        a1-sky/mobile.mp4
  a2-tower/desktop.mp4      a2-tower/mobile.mp4
  a34-inside/desktop.mp4    a34-inside/mobile.mp4
  a5-layers/desktop/1-full.png 2-top.png 3-middle.png 4-bottom.png 5-slab.png
  a5-layers/mobile/...      (optional, same names)
  a6-daynight/desktop/day.png dusk.png night.png
  a6-daynight/mobile/...    (optional, same names)
```
.mov / .webm / .jpg / .webp also work.

## Then run one command
```
npm run frames
```
It prints MB per chapter and total vs budget (desktop 10 MB, mobile 6 MB). If it says OVER BUDGET, tell Claude or lower frame counts in scripts/frames.config.json.
Check the result at http://localhost:3000/lab
