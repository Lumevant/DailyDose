# Daily Dose — Cinematic Website Proposal (v2)

> **What changed in v2:** the hero product is now the brand's **clear iced-coffee cup**, not the ceramic mug. The story ends on an iced latte: espresso poured over milk and ice. Stages 5–6, frames F10–F12 and the open decisions are updated. The cost is unchanged.

**Status:** waiting for approval of the creative direction, duration and still batch. No credits have been spent. Prepared 30 Nov 2026.

Built on [daily-dose-brand-brief.md](daily-dose-brand-brief.md), [daily-dose-menus.json](daily-dose-menus.json) and the two mug photos you supplied.

---

## Part 1 — Project understanding

**The company.** Daily Dose Coffee Roasters is a specialty coffee brand that started in El Gouna in 2022 and roasts in house. It has 5 locations: Abu Tig Marina, Mivida, The Driive, O West and West El Balad. The brand already has a strong identity, which this project keeps exactly as it is:
- **Colours:** butter cream `#FFF5D5`, green `#2B773A`, forest `#083000`, clay `#C66442`, maroon `#51140F`
- **Fonts:** Coolvetica for headings, lowercase with a full stop; Google Sans for body text
- **Logo:** the dot-ring sun mark
- **Drawings:** hand-drawn line art

**Website goals:**
1. Give the brand a proper home instead of a link-tree.
2. Make every menu readable, searchable and findable on Google, as real text with each branch's own prices.
3. Help people find their nearest branch and go there: directions, hours, Talabat ordering for Mivida.
4. Tell the story: El Gouna origin, roasted in house, the SCA 2023 Branding feature, about 700K cups a year.

**Cinematic concept: "from one bean to your daily dose."** One continuous macro journey drives the whole main page as you scroll:
- a single roasted bean
- more beans
- grinding
- extraction
- espresso poured into the real **Daily Dose clear iced cup** of milk and ice, where it marbles through the milk behind the printed logo
- the final iced latte, beaded with condensation

**The hero cup** (from your 3 reference photos):
- **Cup:** clear plastic tumbler with a printed logo (dot-ring mark, "daily dose", "Coffee Roasters")
- **Logo print:** white in photos 1–2, black in photo 3
- **Lid and straw:** a flat clear lid with a black straw

**What changes now that the drink is iced:**
- **No steam.** An iced drink doesn't steam. The finish uses **condensation beads, ice and the milk-and-espresso marbling** instead.
- **The pour is the best moment.** Watching espresso swirl through cold milk inside a clear cup is far stronger than pouring into an opaque mug, and it shows the printed logo the whole time.

**Lighting: bright and warm, not the usual dark coffee advert.** Most coffee commercials are moody and black. Daily Dose's brand is cream paper, morning light and greenery ("your daily escape"). So the footage is lit like a calm El Gouna morning:
- warm daylight
- cream-toned surfaces and backgrounds
- soft green leaf shadows
- the terrazzo counter from your first reference photo

This keeps the footage on-brand, makes it unlike generic stock, and lets forest-green text sit on the cream areas with strong contrast.

### Rules I'll follow
- **Your brief overrides any conflicting default.** The website skill I'm using defaults to Geist and Inter fonts and to real-time Three.js 3D. Where those conflict with your brief or the brand, the brand wins: Coolvetica and Google Sans, the brand palette, and photoreal generated footage. I keep the skill's motion, performance and accessibility rules.
- **No invented facts.** I won't add coffee origins, bean varieties, machine brands or claims Daily Dose hasn't made. The only claims used are already published: "Roasted in house, always.", the El Gouna 2022 origin, the SCA 2023 Branding feature, the 5 locations and about 700K cups.

### Decisions I need from you (each one changes the storyboard)
1. ~~What drink ends in the cup?~~ **Decided:** an iced latte in the clear cup.
   - **The pour:** the cup holds ice and milk, and the espresso is poured in. On the menu this matches the Iced Latte and the iced signatures.
2. ~~Logo print colour~~ **Decided: white print.**
   - **Exact reference:** `daily-dose-assets/references/cup-white-print-EXACT-REF.jpg` (389×841).
   - **What the print shows:** a white "daily dose" wordmark with "Coffee Roasters" under it.
   - **Decided: the print includes the dot-ring mark (the "drawing").** The layout is the dot-ring mark on the left, then "daily / dose" stacked, with "Coffee Roasters" under it, all in white.
     - **Layout reference:** `cup-white-print-WITH-MARK-layout-ref.png`
     - **Shape reference for the mark:** the black-print studio photo (`cup-black-print-studio.webp`)
     - **Cup, liquid and condensation reference:** `cup-white-print-EXACT-REF.jpg`
   - **What the cup looks like:** a clear PET cup with stepped rings near the base, a black straw, a tan iced latte with ice visible, and condensation beads.
3. ~~Lid at the end~~ **Decided: no lid.**
   - The final shot is the open cup with the black straw standing in the ice.
   - The straw is in place from the start of the pour.
4. **Brand check on the new photos.** Two of them (the takeaway cup with the bean bag, and the iced americano under the sail shades) show the **old "by Café Younes" print**. They're kept only as mood references for the El Gouna venue (white arches, sail shades, teal frames) and are filed as "old brand". The footage will only ever show the current **"Coffee Roasters"** print.
   - **Logo file:** a vector or high-resolution file is still welcome. If needed, I'll correct the cup lettering on the key frames in post using the real wordmark.
5. **Packaging.** The only bag photo shows old "by Café Younes" packaging, so **packaging stays out of the footage** unless you send current bag photos.
6. **Opening hours** for the Cairo branches. Only El Gouna's (8 AM–11 PM) is published. Without them, those branches show "Hours on Google Maps".
7. **Language.** English only at launch, or English plus Arabic (RTL)? I recommend building bilingual-ready now and adding Arabic in phase 2.

---

## Part 2 — Website structure

### Main page: one continuous cinematic journey
| # | Section | Purpose | Real content |
|---|---|---|---|
| 1 | **Intro** | First impression and the scroll invitation | Logo; H1 "more than coffee."; "It's a daily dose of everything good."; scroll cue; nav |
| 2 | **Our story** | Who they are | El Gouna 2022, a "cozy corner" by the marina; started as a home hobby; 5 locations; ~700K cups a year (shown as a counter) |
| 3 | **Roasted in house** | Craft and credibility | "Roasted in house, always."; "Speciality coffee, good food, and all the good stuff, daily."; SCA Coffee Design Awards 2023 Branding feature |
| 4 | **Signatures** | Show the drinks people love | 5–6 cards from the real menu: Spanish Latte, Salted Caramel Latte, Pistachio Latte (blended), Pour Over V60, Spanish Matcha, Banana Latte. The price shown follows the selected branch. |
| 5 | **The menu** | Browse the full menu inside the journey | Branch switcher (5 branches; The Driive and O West share the kiosk menu), category tabs, items with descriptions and prices, a search box, and a "Full menu" link |
| 6 | **Visit us** (final) | Conversion | 5 branch cards with directions, hours and phone (El Gouna); "Order on Talabat" for Mivida; closing line "See you tomorrow?"; Instagram/TikTok |
| — | Footer (after the cinematic ends) | Utilities | Leave a review (send people to Google Maps reviews instead of the private form), socials, language switch, small print |

**Primary calls to action:**
- **Get directions:** the main conversion
- **See the menu**
- **Order on Talabat:** Mivida only, the only verified delivery listing

### Separate functional pages (simpler layout, same identity)
- **`/menu` and `/menu/[branch]`:** the full searchable menu with filters (hot/iced/blended, served all day, before/after 3 PM) and each branch's own prices, built from `daily-dose-menus.json`. These are the pages Google indexes.
- **`/locations/[branch]`:** map, Directions button, hours, the right menu, and LocalBusiness structured data so they show up in "coffee near Mivida" searches.

### Phase 2, waiting on real information
Shop beans, Corporate & catering, Careers and Arabic. These need real product, pricing and contact details from Daily Dose, so I won't fill them with invented content.

### Built in from the start
- SEO: meta tags, Open Graph, structured data for each branch and menu
- Accessibility: WCAG AA contrast, keyboard navigation, reduced-motion mode
- Graceful fallback: every word stays on the page as real text, even with no video

---

## Part 3 — Cinematic and website mapping

**Recommended source duration: 30 seconds.** That's 6 stages of about 5 seconds each, played at 24 fps.
- **Why not shorter:** 30 s gives the grind, the extraction and the pour time to develop without rushing.
- **Why not longer:** more footage means more cost and heavier files without a better story.
- **Scroll length is separate from footage length.** The main page runs about 1,000 vh (roughly 10 screens of scrolling) on desktop. Sections get uneven scroll lengths, and the menu gets the most.

| Section | Scroll % | Video time | Cinematic stage: subject, action and camera | Desktop layout | Mobile layout | Content in and out | Transition to next |
|---|---|---|---|---|---|---|---|
| 1 Intro | 0–8 | 0.0–3.5 s | **One bean.** Extreme macro of a single roasted bean on warm cream, with raking morning light and a soft leaf shadow. A very slow push-in, rotating about 10°. | Bean in the right third. Logo, H1 and line on the left; nav across the top. | Bean in the upper-middle. Text in the lower third. | Text visible at load. Fades and lifts out at 6–8%. | Shadows drift as the camera keeps pushing in. |
| 2 Our story | 8–22 | 3.5–9.0 s | **More beans.** Beans tumble gently into frame in slow motion and settle around the hero bean. The camera keeps pushing in, then tilts down as the beans start sliding. | Beans gather on the left. Story text on the right in 2 short blocks, plus the 700K counter. | Beans at the top. Text card at the bottom. | Line-by-line slide-up reveals; the counter animates once. | Beans slide down a chute and the camera follows downward. |
| 3 Roasted in house | 22–36 | 9.0–15.0 s | **Grinding.** Beans drop into steel conical burrs (real grinder macro) and crack into fine grounds. Grounds fall in a stream; the camera follows them down into the portafilter basket. | Burr and stream in the centre-right. Headline "roasted in house, always." on the left; SCA badge below. | Stream centred and tall (portrait suits a vertical stream well). Text at the top. | Text in at 24%, out at 34%. | Grounds land and settle; quick tamp, and the puck surface is level. |
| 4 Signatures | 36–50 | 15.0–20.0 s | **Extraction.** The camera arcs down past the side of the bottomless portafilter to its underside. Drops form through the basket holes, then join into one honey-brown stream with golden crema. | Stream in the centre. Signature cards in a row along the bottom (desktop) or a horizontal swipe row (mobile). Iced signatures come first: Iced Latte, Spanish Latte, Salted Caramel Latte, Pistachio Latte, Spanish Matcha, Banana Latte. | Stream centred top to bottom. Cards swipe sideways at the bottom. | Cards stagger in. A branch picker shows the local price. | The stream lengthens downward; the clear cup's rim and the top of the ice enter at the bottom of the frame. |
| 5 The menu | 50–76 | 20.0–24.0 s (slowed and held) | **The pour.** The espresso stream hits the ice inside the Daily Dose clear cup, which already holds cold milk and a black straw. Seen side-on through the cup wall, dark espresso blooms down through the white milk in slow marbled clouds, right behind the printed logo. The camera is almost still, with a slow drift to the side, which suits long reading. | The cup sits in the left 40%, logo facing the camera. The menu panel fills the right 55% on a cream card. | The cup is a top band (about 32% of the height); the tall cup suits portrait well. The menu panel fills the rest. | The panel enters at 50% and stays for the whole section. The video advances slowly, so the scene never jumps while people read. | Pour stops; the marbling keeps slowly mixing; condensation starts forming; the camera starts pulling back. |
| 6 Visit us | 76–100 | 24.0–30.0 s | **Final reveal.** The camera pulls back and rises a little to show the full clear cup on the terrazzo counter in soft morning light: ice, marbled iced latte, black straw, and beads of condensation catching the light. Soft greenery blurs behind, and the logo faces the camera. The footage holds on the final frame for the last 6% of scroll. | Cup in the right half. Branch cards, CTAs and "see you tomorrow?" on the left. | Cup in the top half. Cards in a swipe row. CTA buttons pinned at the bottom. | Cards stagger in at 80%. All CTAs stay usable while held. | — (the footer follows) |

### Continuity rules
- One light direction (warm, from the upper left) throughout
- One cream-and-green colour grade
- The camera only ever moves continuously: push-in → tilt down → follow down → arc under → hold → pull back
- No cuts, no morphing; each stage hands over through physical motion, with gravity always pointing down
- The website text never appears inside the footage

---

## Part 4 — Production estimate (live Higgsfield prices, 30 Nov 2026)

**Account:** Ultra plan, **3,532.92 credits** available.

**Unlimited generations:** not available right now, so all prices below are in credits.

**Model for stills: Nano Banana Pro is available at 4K.** It costs **4 credits per image**, landscape or portrait, confirmed by the price check.

### Step 1 — Storyboard stills (the only batch I'm asking approval for now)
| Item | Count | Credits |
|---|---|---|
| Landscape 16:9 4K storyboard frames (Nano Banana Pro). F01–F12 are listed below. | 12 | **48 (confirmed)** |
| Mobile 9:16 crop previews, cropped locally from those frames with ffmpeg | 12 | 0 |
| Desktop and mobile website composition previews: live HTML/CSS placed over the stills, built locally | 6 sections × 2 | 0 |
| Likely dedicated portrait frames, quoted later and only for frames that fail the crop check (probably F01, F05, F12) | 3–6 | 12–24 (estimate, separate approval) |

**The 12 storyboard frames:**
- **F01** (0 s): hero bean
- **F02** (2.5 s): push-in
- **F03** (5 s): beans tumbling in
- **F04** (8 s): beans sliding toward the burrs
- **F05** (10.5 s): burr cracking beans
- **F06** (13 s): grounds stream into the basket
- **F07** (15 s): tamped puck
- **F08** (17 s): underside, first drops
- **F09** (19.5 s): single stream and crema
- **F10** (22 s): stream hits the ice in the clear cup; first espresso clouds bloom into the milk behind the logo
- **F11** (25 s): marbling fills the cup; condensation forms; pull-back begins
- **F12** (30 s): final clear iced cup with straw, condensation and terrazzo

The frames aren't evenly spaced. There are more frames around the grind and the extraction, because those moments change the most.

### Step 2 — Video (preliminary, for comparison only; not requested yet)
This is 30 s per format, built as 6 chained clips of 5 s. Each clip's last frame becomes the next clip's first frame.

| Option | Price per clip | Landscape only | Landscape + dedicated portrait | Notes |
|---|---|---|---|---|
| **Kling 3.0 Omni Frames, Pro** (assumed 1080p) | 6.25 / 5 s | 37.5 | 75 | Start and end frames. A 1080p landscape can't be cropped to mobile (too low resolution), so it needs portrait clips too. |
| **Kling 3.0 Omni Frames, 4K** | 30 / 5 s | **180** | 360 | A 4K landscape crops to a full **1215×2160 portrait**, which is above the 1080×1920 mobile export. One generation can feed both formats. |
| Kling 3.0, Pro | 8.75 / 5 s | 52.5 | 105 | Start and end frames. |
| Kling 3.0, 4K | 30 / 5 s | 180 | 360 | |
| **Kling 4.0, 1080p** | 37.5 / 10 s (3.75/s) | 112.5 | 225 | Clips up to 30 s, with **ordered middle keyframes**, which gives the best continuity. |
| **Kling 4.0, 4K** | 90 / 10 s (9/s) | 270 | 540 | Same as above at 4K. |

**My current recommendation: Kling 3.0 Omni Frames at 4K, generated in landscape.**
- **Mobile from the same footage:** cut the mobile version from the 4K footage wherever the subject stays inside the crop.
- **Portrait clips only where needed:** generate dedicated portrait clips only for stages the storyboard flags.
- **Expected total:** about **180–240 credits**, assuming 0–2 portrait clips at 30 each.
- **Why 4K:** what it buys here is the mobile crop, more than extra sharpness. After web compression, a 1080p desktop export from a 4K source looks only slightly sharper.

**I'll confirm one thing before any video spend:** whether "4K" on these models is native or upscaled. Higgsfield doesn't say.

**Expect retries.** Macro liquid physics such as crema, drips and the pour usually need retries. Realistically, plan for about 1.5× the base video cost. Each retry still needs your separate approval, and I won't go over any limit you set.

**Upscaling:** not needed for the 4K route. The 1080p routes need portrait generation, not upscaling.

### Rendering approach (final decision after the review footage; no cost)
- **Recommended: scroll-scrubbed image sequences on a canvas.**
  - Frames are loaded stage by stage, so Stage 1 shows instantly.
  - Desktop and mobile get separate frame sets, so each device downloads only its own.
  - Reason: scrubbing an MP4 backwards is unreliable on iPhone Safari.
- **Also tested:** a scrubbed MP4 with 0.5 s keyframes, as the master instructions require. I'll pick whichever feels smoother on real scrolling.
- **Not Three.js/WebGL.** The visuals are photoreal footage, not real-time 3D, so WebGL wouldn't add anything here.

### Tech stack (no paid services)
- **Astro** (a static site generator) with TypeScript, so the pages are fast and Google can read them
- **GSAP + ScrollTrigger + Lenis** for one scroll controller that drives the footage, the content and the nav state
- **Menu and branch data** loaded from `daily-dose-menus.json`
- **Fonts:** Coolvetica for local development only. Buy its web licence before publishing; Google Sans is open source.
- **Hosting:** decided later, and free static hosting works.

---

## Video quote (30 Nov 2026, after storyboard v2 was approved)

**Spent so far:** 64 credits on stills. **Balance:** 3,468.92.

**Approved storyboard:** v2, frames F01–F12. The job IDs are in `storyboard/job-ids.txt`.

### Recommended: 11 linked clips, one between each pair of approved frames
| Clip | From → to | Length | What happens | Section |
|---|---|---|---|---|
| C01 | F01 → F02 | 3 s | Slow push-in on the hero bean | 1 Intro |
| C02 | F02 → F03 | 3 s | Beans tumble in; the camera drifts so the cluster moves left | 1→2 |
| C03 | F03 → F04 | 3 s | Beans slide over the edge into the grinder throat; tilt down | 2 Our story |
| C04 | F04 → F05 | 3 s | Follow the beans down into the grinding chamber | 2→3 |
| C05 | F05 → F06 | 3 s | Grounds spill out and stream into the portafilter | 3 Roasted in house |
| C06 | F06 → F07 | 3 s | The mound settles and is tamped level | 3→4 |
| C07 | F07 → F08 | 3 s | The camera arcs down under the portafilter; first drops form | 4 Signatures |
| C08 | F08 → F09 | 3 s | Drops merge into one stream with crema | 4 Signatures |
| C09 | F09 → F10 | 3 s | Follow the stream down into the clear cup; the espresso swirls into the milk | 4→5 Menu |
| C10 | F10 → F11 | 3 s | The pour ends, the swirl settles, condensation forms | 5 Menu |
| C11 | F11 → F12 | 3 s | Pull back and arc to the final hero cup | 6 Visit us |

**Total: 33 s.** That's 3 s longer than the approved 30 s, because 3 s is the shortest clip Kling allows.
- **Scroll timing:** the scroll-to-timestamp map scales to match, so the section ranges stay the same as a percentage of scroll.
- **Why this route:** every join between clips is an approved storyboard frame, so the camera can't wander. Each clip is also short, which keeps liquids and particles more stable.

### Live prices (Higgsfield, 30 Nov 2026; sound off)
| Option | Price | Landscape | Phone version | **Total** |
|---|---|---|---|---|
| **A. Kling 3.0 Omni Frames, 4K, 11 × 3 s (recommended)** | 18 credits per 3 s clip (6/s) | 198 | Cut from the 4K footage (1215×2160, above 1080×1920): 0 | **198** |
| B. Kling 3.0, 4K, 11 × 3 s | 18 per clip (6/s) | 198 | 0 | 198. Same price and the same start/end frame control; it's the older model without the Omni improvements. |
| C. Kling 4.0, 4K, 2 × 15 s with ordered middle frames (F01→F07, F07→F12) | 135 per 15 s (9/s) | 270 | 0 | 270. Only one join, but less control over when each frame is reached, and it costs 36% more. |
| D. Kling 3.0 Omni Frames, Pro (about 1080p), 11 × 3 s | 3.75 per clip | 41.25 | A 1080p crop is too small for phones, so this needs 12 portrait stills (48) plus 11 portrait clips (41.25) | **≈130.50** |
| E. Kling 4.0, 1080p, 2 × 15 s | 56.25 per clip | 112.5 | Needs portrait stills (48) plus portrait clips (112.5) | ≈273 |

### Notes
- **4K may not be true 4K.** Higgsfield doesn't say whether Kling's 4K mode is native or upscaled. Either way, the phone version needs at least 1215 px of width in the crop. Only the 4K routes give that without a second, portrait-only shoot that could drift from the desktop version.
- **Sharpness after compression:** on the desktop site, 4K → 1080p looks only slightly sharper than native 1080p once compressed for the web. The real benefit is that one shoot serves both desktop and phone.
- **Upscaling:** not needed for A, B or C.
- **Retries:** macro liquid shots (C08–C10) are the most likely to need one. Each retry costs 18 credits and needs your separate approval. A realistic allowance is 2–4 retries (36–72 credits), but none is included in the cap below.
- **Spending cap for this batch: 198 credits.** It covers exactly 11 clips and nothing else.

## Approvals requested now
1. Website structure (Part 2)
2. Cinematic concept, bright brand lighting and the stage mapping (Part 3)
3. **30-second** source duration
4. **Storyboard batch:** 12 × Nano Banana Pro 4K 16:9 = **48 credits**, with a hard cap of 48
5. Still open, but not blocking the storyboard: Cairo opening hours (6) and language (7)

> Now that the white-print reference is good enough, all 12 frames can be generated in one batch (48 credits).
