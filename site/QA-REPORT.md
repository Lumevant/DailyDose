# QA report — build v1 (30 Nov 2026)

**Where it was tested:** the Chromium-based browser pane inside the Claude desktop app, with emulated viewports:
- Desktop: 1440×900
- Phone: 375×812, using the phone touch user-agent preset

**What wasn't tested:** I had no access to real iPhones, Android phones, Safari or Firefox, so those are **not tested**.

## What was tested and passed
| Area | Test | Result |
|---|---|---|
| Build | `astro build`: 13 static pages, no errors or warnings | ✓ |
| Film | The correct file loads per device: desktop MP4 on landscape screens, phone MP4 on portrait screens below an aspect ratio of 0.8 | ✓ |
| Film ↔ scroll | Forward and backward samples at 100 / 80 / 55 / 30 / 10 / 0 % scroll; the film time always equals its target (e.g. 32.92 s at the bottom, 0.00 s at the top) | ✓ |
| Film stops with scroll | No autoplay: the film eases to the frame for the scroll position and stops there | ✓ |
| Nav jumps | "Our story" and "Locations" scroll to the chapter, the film syncs (5.49 s, 29.98 s), the right nav link is highlighted, and the text is visible on landing | ✓ (after fix 4) |
| Content placement | Each chapter checked against the film on desktop and phone: intro, story, craft, signatures, menu, final reveal | ✓ (after fixes 1, 3) |
| Menu panel | Branch switch, category chips (only the current branch's), search ("matcha" at Abu Tig Marina → 5 items at Gouna prices), internal scrolling | ✓ (after fix 2) |
| Signature prices | Follow the chosen branch (e.g. Spanish Latte from 165 at Mivida, from 185 at Abu Tig Marina) and the choice is remembered | ✓ |
| Final reveal | Desktop: cup on the right, branches on the left. Phone: headline at the top, swipe row of branches at the bottom, cup visible in the middle | ✓ (after fix 3) |
| Reduced motion / no film | `/?static`: no video requested, a storyboard still behind each chapter, all text and controls visible | ✓ |
| No JavaScript | Markup defaults to `.no-js`, so the film mode (`.cine-on`) never switches on and the static layout shows | ✓ by design (not separately run in a JS-disabled browser) |
| Keyboard | Visible focus ring; tabbing into a faded chapter scrolls it into view (Tab from the intro → signatures branch picker) | ✓ (after fix 5) |
| Console | No errors on the home, menu and location pages | ✓ |
| SEO basics | One H1 per page, title and description, canonical, Open Graph, JSON-LD (Organization + 5 CafeOrCoffeeShop, Menu, CafeOrCoffeeShop per branch) | ✓ present (not run through Google's Rich Results test) |
| Subpages | `/locations/`, `/menu/west-el-balad/` render and link correctly | ✓ |

## Problems found during testing, now fixed
1. **Story text overlapped the bean.** The film moves the bean left only around 5.5 s, so the chapter timing was shifted (intro 0–5.5 s, story 5.5–9.5 s).
2. **The `hidden` attribute was overridden by CSS**, so all branches' category chips showed at once, and search filtering would have failed. Fixed with a global `[hidden]` rule.
3. **Phone:** the final card covered the cup reveal, and the "Prices at" label had low contrast. Rebuilt the phone final layout, and added a backing card to the intro and signatures headers.
4. **Smooth scroll measured the page before film mode switched on**, which briefly capped scrolling at about 40% of the page. It now starts after film mode is on and re-measures on load and after fonts load.
5. **Faded chapters were `inert`**, so keyboard users skipped the menu and branch links. They're now focusable, and focusing one scrolls it into view.

## Known limitations
- **Real phones:** scrubbing hasn't been tested on a real iPhone or Android phone. If seeking feels jerky on iOS, the free next step is a comparison export with 0.25 s keyframes, or an image-sequence version.
- **Video size:** the films are 24 MB (desktop) and 27 MB (phone). The poster shows instantly and the content never waits for the video, but phone data use is high. A lighter phone encode is a free option.
- **Accepted film flaws:** a floating straw at about 24.7–25.2 s (the start of the menu chapter), and a brief blurry morph at about 13 s. Both were accepted at the motion review.
- **Arabic, shop, catering and careers:** phase 2. These need real information from Daily Dose.
- **Not run:** Lighthouse and performance audits, and automated accessibility checks such as axe.
