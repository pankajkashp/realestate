# ASSETS.md: kaunsi image, kaunsa video, step by step

Seedha funda: **pehle 6 images banao, phir unhi images se 3 videos banao.**
Images "keyframes" hain: video kahan se shuru ho aur kahan khatam ho. Isse building har shot mein same dikhegi aur scroll ek hi camera jaisa lagega.

```
IMAGES (stills)                          VIDEOS (image-to-video)
S1 Master tower   ── reference ──┐
S2 Sirf badal ───────────────────┼──► V1 Sky      (S2 ──► S3)
S3 Upar se tower ────────────────┼──► V2 Tower    (S3 ──► S4)
S4 Balcony close-up ─────────────┼──► V3 Inside   (S4 ──► S5 ──► kitchen ──► bedroom)
S5 Living room (andar) ──────────┘
S6 Living room: day, dusk, night (3 images)        ──► Day/Night chapter
L  Floor layers: top, middle, bottom (3 images)    ──► Tower chapter
```

Total: **12 images + 3 videos** (sirf desktop 16:9). Mobile 9:16 abhi optional hai, kyunki script desktop se crop kar leti hai.

---

## 0. Tools aur settings (ek baar)

- **Image tool:** jo bhi aapke paas ho, jaise Gemini image (Nano Banana), ChatGPT image, Midjourney ya Ideogram. Aisa tool chuno jisme **reference image dekar edit** ho sake, kyunki S3, S4 aur L isi tarah banenge.
- **Video tool:** jisme **start frame + end frame** (first/last frame) ka option ho. Jaise Google Flow (Veo) ka "Frames to Video", Kling, Runway ya Luma.
- **Har image:** 16:9, sabse badi resolution, PNG ya JPG.
- **Har video:** 1080p ya usse zyada, 6–10 second, no cuts, slow aur steady camera, MP4 download.
- **Watermark wala output nahi chalega.** Commercial use allowed hona chahiye.

**Style line, har prompt ke end mein copy karo:**
```
photoreal architectural visualization, cinematic, natural light, warm neutral palette, sand and stone tones, low wide lens, no people, no text, no logos, no signage, no watermark
```

---

## STEP 1: S1 Master tower (sabse zaroori)

**Kya hai:** aapki building ka "official photo". Har baaki asset isi se banega.
**Kaise:** 4–8 versions generate karo aur best ek chuno. Isse save karke rakho, baar-baar reference mein dena hai.

Prompt:
```
A modern slender residential tower, 20 floors, warm beige stone facade with vertical fins, floor-to-ceiling glass, deep balconies with thin metal railings and some plants, rooftop with a small garden. Standing alone, seen from street level at a slight upward angle, golden hour, soft haze, clear sky with a few clouds. 16:9.
+ style line
```
Save as: `S1-master.png` (ye site pe nahi jaata, sirf reference hai)

**Locked (2026-12-07): S1 approve ho gaya.** Ab har prompt mein "Same tower as the reference" ke saath ye description bhi add karo:
```
slender 20-floor residential tower, warm beige stone facade, tall vertical bronze fins between two glass wings, cantilevered balconies with glass railings and plants on every floor, rooftop garden with trees, double-height glass lobby, low boundary wall with stone gate pillars and hedges
```

---

## STEP 2: S2 Sirf badal (V1 ka start frame)

Prompt:
```
Looking straight ahead through soft morning clouds high in the sky, thick white and warm cream clouds filling the frame, gentle sunrise light from the left, no ground visible, calm and airy. 16:9.
+ style line
```
Save as: `S2-clouds.png`

---

## STEP 3: S3 Upar se tower (V1 ka end, V2 ka start)

**Kaise:** **S1 ko reference** mein do, aur ye prompt likho:
```
Same tower as the reference image, exact same design and materials. Aerial view from high above and far away, the tower in the centre of the frame, light clouds drifting below the camera, surrounding low-rise city softly hazy, morning light. 16:9.
+ style line
```
Check karo: building S1 jaisi hi dikhni chahiye (wahi facade, balconies, roof garden).
Save as: `S3-aerial.png`

---

## STEP 4: S4 Balcony close-up (V2 ka end, V3 ka start)

**Kaise:** S1 reference mein do:
```
Same tower as the reference image. Close view of one balcony on a middle floor, seen from outside at the same height, large glass sliding doors closed, thin railing, a few potted plants, warm late morning light, interior softly visible through glass. 16:9.
+ style line
```
Save as: `S4-balcony.png`

---

## STEP 5: S5 Living room (V3 ka middle frame)

Prompt:
```
Inside a modern 2BHK apartment living room, camera standing just inside the open balcony glass doors looking into the room, light sofa, wooden floor, open kitchen visible at the back, a corridor to the bedroom on the right, minimal furniture, warm neutral palette, bright natural daylight. 16:9.
+ style line
```
Save as: `S5-living.png`

---

## STEP 6: S6 Day / Dusk / Night (3 images, framing same)

**Ye video nahi, 3 photos hain.** Day/Night chapter inko scroll pe blend karta hai, isliye camera bilkul nahi hilna chahiye.

1. Pehle **Day** banao:
```
Same apartment as the reference, living room seen from inside towards the balcony, large glass doors, city skyline outside, bright midday sun, a patch of sunlight on the wooden floor. 16:9.
+ style line
```
(S5 ko reference do, taaki room same lage.)

2. Phir **Day image ko edit** karke **Dusk** banao: `Same image, same camera and furniture. Change only the time to golden hour: warm orange sunset light, long shadows.`
3. Phir Day image ko edit karke **Night** banao: `Same image, same camera and furniture. Change only the time to night: warm table lamps on inside, city lights outside, dark blue sky.`

Save as: `day.png`, `dusk.png`, `night.png`

---

## STEP 7: L Floor layers (3 images)

Tower chapter mein building "khulti" hai: upar, beech aur neeche ke hisse alag-alag dikhte hain.
**Kaise:** S1 reference mein do, aur har ek ke liye alag prompt:

```
Same tower as the reference, isometric view, plain dark navy background, soft studio light, showing ONLY the top third of the building (top floors and rooftop garden). Wide 3:2 frame, building centered.
```
- `2-top.png` → "ONLY the top third"
- `3-middle.png` → "ONLY the middle third (middle floors)"
- `4-bottom.png` → "ONLY the bottom third (lower floors and podium with entrance)"

Optional: `1-full.png` (poori building) aur `5-slab.png` (ek single floor slab). Abhi site ye do use nahi karti.

---

## STEP 8: V1 Sky video

Video tool mein **start frame = S2-clouds**, **end frame = S3-aerial**.
```
Slow cinematic camera descent through soft morning clouds, clouds part and the residential tower is revealed below, smooth steady motion, no cuts, no shake.
```
8 second. Save as: `desktop.mp4` → folder `a1-sky`

---

## STEP 9: V2 Tower video

**Start = S3-aerial**, **end = S4-balcony**.
```
Smooth continuous forward push from the aerial view down toward the tower, camera glides to one balcony on a middle floor, golden light, no cuts, no people.
```
8 second. Save as: `desktop.mp4` → folder `a2-tower`

---

## STEP 10: V3 Inside video (ek hi file, do hisse)

Site pe room tags isi order mein badalte hain: **Balcony → Living room → Kitchen → Bedroom**. Video bhi isi order mein chalna chahiye.

1. **Part 1:** start = **S4-balcony**, end = **S5-living**:
```
Camera moves toward the balcony, the glass doors slide open, camera steps inside into the bright living room, smooth steady motion.
```
2. **Part 2:** tool ka **Extend** option use karo (Part 1 ke last frame se aage):
```
Continue the same slow walk: pass the open kitchen on the left, turn right into the corridor and enter the bedroom with window light. Same speed, no cuts.
```
3. Dono parts ko **ek hi file** mein export karo (8–12 second). Agar tool merge nahi karta, to dono files bhej do, main jod dunga.

Save as: `desktop.mp4` → folder `a34-inside`

---

## STEP 11: Files kahan daalni hain

Project folder `realestate/assets-src/` ke andar. Purani test files replace kar do, naam bilkul same rakhna:

```
assets-src/
  a1-sky/desktop.mp4                  ← V1
  a2-tower/desktop.mp4                ← V2
  a34-inside/desktop.mp4              ← V3
  a5-layers/desktop/2-top.png         ← L
  a5-layers/desktop/3-middle.png      ← L
  a5-layers/desktop/4-bottom.png      ← L
  a6-daynight/desktop/day.png         ← S6
  a6-daynight/desktop/dusk.png        ← S6
  a6-daynight/desktop/night.png       ← S6
```
(`a5-layers/desktop` aur `a6-daynight/desktop` folders khud banane honge.)
S1 se S5 site pe nahi jaate. Unhe `assets-src/keyframes/` mein rakh do, sirf backup ke liye.

Phir Terminal mein:
```
npm run frames
```
Aur `http://localhost:3000` kholke scroll karo.

---

## Checklist (tick karte jao)

| # | Cheez | Type | Bana? |
|---|---|---|---|
| 1 | S1 Master tower | image (reference) | ☐ |
| 2 | S2 Clouds | image (keyframe) | ☐ |
| 3 | S3 Aerial tower | image (keyframe) | ☐ |
| 4 | S4 Balcony | image (keyframe) | ☐ |
| 5 | S5 Living room | image (keyframe) | ☐ |
| 6 | day.png | image (site) | ☐ |
| 7 | dusk.png | image (site) | ☐ |
| 8 | night.png | image (site) | ☐ |
| 9 | 2-top.png | image (site) | ☐ |
| 10 | 3-middle.png | image (site) | ☐ |
| 11 | 4-bottom.png | image (site) | ☐ |
| 12 | V1 Sky | video (site) | ☐ |
| 13 | V2 Tower | video (site) | ☐ |
| 14 | V3 Inside | video (site) | ☐ |

**Ek-ek karke bhi chalega.** Sirf V1 bana ke `npm run frames` chala do, Sky chapter asli ho jayega, baaki test pe chalte rahenge.

## Common galtiyan
- **Building har video mein alag dikh rahi hai:** start/end frame wala option use nahi kiya. Hamesha S-images ko frames ki tarah do.
- **Video mein cut ya jhatka hai:** prompt mein "no cuts, steady" likho aur 6–10 second ka hi rakho.
- **Kisi frame mein text, logo ya log aa gaye:** wo version reject karo, dobara generate karo.
- **Watermark hai:** wo file nahi chalegi.

## Mobile (baad mein, optional)
Mobile ke liye yahi saare steps 9:16 mein karo aur files `mobile.mp4` / `mobile/` folder mein daal do. Jab tak nahi karoge, script desktop video ko beech se crop karke mobile frames bana degi.
