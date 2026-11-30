# Daily Dose film — review cut v1 (30 Nov 2026)

**Files** (review copies, not the final exports):
- `review-desktop-1920x1080.mp4`: 24.2 MB
- `review-mobile-1080x1920.mp4`: 27.4 MB

**Video settings, both files:**
- H.264, yuv420p, fast-start
- 24 fps, which matches the source
- 33.04 s long, 793 frames
- Keyframe every 0.5 s (12 frames), no audio

**Source clips:**
- 11 × Kling 3.0 Omni Frames "4K"
- Each clip is 3856×2148 at 24 fps, 3.04 s
- Kept in `cinematic/clips-4k/`, with the job IDs in `cinematic/clip-jobs.txt`

**Credits:**
- Spent on video: 198, exactly the approved cap
- Total spent on the project: 262
- Balance left: 3,270.92

**How the clips were joined:** the repeated frame at each join was dropped, so every clip hands over exactly on its approved storyboard frame.

**How the phone version was made:** it's cut from the 4K footage. The crop window glides smoothly between each frame's subject position.

## Checks I ran
- **Dropouts:** automatic scan for black frames and frozen frames over the whole desktop cut. None found.
- **Overview:** contact sheets at 1-second intervals, desktop and phone.
- **Close-ups:** frame-by-frame looks at 4 frames per second around the grinder (12–14 s) and the pour (24–26 s).
- **Not tested yet:** scroll-scrubbing smoothness in a browser. That happens during website build.

## Timestamp map
| Time | Clip | Content | Section |
|---|---|---|---|
| 0.0–3.0 | C01 | Push-in on the hero bean | Intro |
| 3.0–6.0 | C02 | Beans tumble in | Intro → Our story |
| 6.0–9.0 | C03 | Beans slide into the grinder throat | Our story |
| 9.0–12.0 | C04 | Down into the burrs | Our story → Roasted |
| 12.0–15.0 | C05 | Grounds stream into the portafilter | Roasted in house |
| 15.0–18.0 | C06 | Tamp | Roasted → Signatures |
| 18.0–21.0 | C07 | Arc under the portafilter; first drops | Signatures |
| 21.0–24.0 | C08 | Drops merge into one stream | Signatures |
| 24.0–27.0 | C09 | Stream into the clear cup | Signatures → Menu |
| 27.0–30.0 | C10 | Swirl settles, condensation forms | Menu |
| 30.0–33.0 | C11 | Pull back to the final hero cup | Visit us |

## Problems found
| # | Time | Clip | Problem | Fix |
|---|---|---|---|---|
| 1 | **24.7–25.2 s** | C09 | **A black straw floats in mid-air** before the cup comes into view. Then, for a few frames, the cup holds only espresso and ice (no milk) before the milk appears. Both are clearly wrong when you pause or scrub. | Regenerate C09 (18 credits). Editing can't fix it. |
| 2 | **13.0–13.4 s** | C05 | The transition from the burrs to the chute passes through a blurry, smeared cream shape. It reads like a morph rather than a camera move. | Regenerate C05 (18 credits), or keep it and pass that moment quickly on scroll (free; a 0.4 s blur is less noticeable while scrolling). |
| 3 | 31–33 s (phone only) | C11 | The phone crop trims the right edge of the cup in the final hold. | Free: shift the crop and re-export. |

## Decision (30 Nov 2026)
The user approved the motion as it is: **no regeneration** of C05 or C09. The only change is the free phone crop fix on C11.

## Final exports: `cinematic/final/`
| File | Details |
|---|---|
| `cinematic-desktop.mp4` | 1920×1080, H.264 High, yuv420p, 24 fps, 33.04 s, 793 frames, 24.19 MB, fast-start ✓, keyframe every 0.50 s (67 keyframes) |
| `cinematic-mobile.mp4` | 1080×1920, same settings, 27.40 MB |
| `poster-desktop.jpg/.webp`, `poster-mobile.jpg/.webp` | Taken from the actual first decoded frame of each export |
| `last-frame-desktop.jpg`, `last-frame-mobile.jpg` | Final hold frame, also used for the reduced-motion and fallback view |
| `verification.json` | Machine-checked specs |

The 4K source clips are kept in `cinematic/clips-4k/`.

### Checks on the final files
- Black-frame and freeze scan on both files: none found.
- The first decoded frame matches approved F01; the last frame matches approved F12 (no lid, logo correct).
- Phone final hold: the logo words are fully in frame. The cup is almost as wide as the phone frame, so the dot-ring mark sits right at the left edge. This is the best balance; the cup can't fit with margin on both sides.
- Known flaws kept by choice: C09 at 24.7–25.2 s (floating straw) and C05 at 13.0–13.4 s (blurry transition).
- **Not tested yet:** scroll-scrubbing smoothness forwards and backwards on real devices. That happens during the website build. If seeking feels jerky, the next step is a comparison export with a 0.25 s keyframe interval or an image-sequence version, which is free to produce.
- **Size:** 24–27 MB is heavy for phones. The website will load it progressively; a lighter phone encode is a free option if needed.

## What looks good
- Bean push-in and tumble (0–6 s)
- Beans pouring into the grinder (6–11 s)
- Grounds stream and tamp (14–18 s)
- Small first drops merging into the stream (19–24 s)
- The swirl and condensation (26–30 s)
- The final pull-back with the logo readable (30–33 s)
- Colour and light stay consistent across all 11 joins
