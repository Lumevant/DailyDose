/* ------------------------------------------------------------------
 * Unified scroll controller.
 *
 * One rAF loop reads the scroll position once per frame and drives
 * everything from it: the film's current time, each chapter's copy
 * (fade/slide in and out), the nav's current link and the progress bar.
 * Nothing autoplays: when scrolling stops the film eases to the frame
 * that matches the scroll position and stops there.
 *
 * Off-switches (all fall back to static storyboard stills + full content):
 *  - prefers-reduced-motion
 *  - the video fails to load
 *  - no JS (the html keeps .no-js and CSS never enables .cine-on)
 * ------------------------------------------------------------------ */
import Lenis from 'lenis';

type Chapter = { el: HTMLElement; id: string; t0: number; t1: number; hold: number; top: number; h: number; copies: HTMLElement[]; scrims: HTMLElement[]; final: boolean };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

export function initCinema() {
  const root = document.documentElement;
  // ?static forces the reduced-motion version (handy for QA and for slow devices)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).has('static');
  const video = document.querySelector<HTMLVideoElement>('[data-cine-video]');
  const bar = document.querySelector<HTMLElement>('[data-progress]');
  const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav__links a[data-target]')];

  const chapters: Chapter[] = [...document.querySelectorAll<HTMLElement>('[data-chapter]')].map((el) => ({
    el, id: el.id,
    t0: +el.dataset.t0!, t1: +el.dataset.t1!, hold: el.dataset.hold ? +el.dataset.hold : 1,
    top: 0, h: 0,
    copies: [...el.querySelectorAll<HTMLElement>('[data-copy]')],
    scrims: [...el.querySelectorAll<HTMLElement>('.scrim')],
    final: !!el.querySelector('[data-final]'),
  }));

  let lenis: Lenis | null = null;

  // ---- film ----
  let cineOn = false;
  let portrait = false;
  const pickSource = () => {
    if (!video) return;
    const p = innerWidth / innerHeight < 0.8;
    if (cineOn && p === portrait && video.src) return;
    portrait = p;
    video.src = p ? video.dataset.srcMobile! : video.dataset.srcDesktop!;
    video.preload = 'auto';
    video.load();
  };
  if (!reduce && video) {
    cineOn = true;
    root.classList.add('cine-on');
    pickSource();
    video.addEventListener('loadeddata', () => root.classList.add('cine-ready'), { once: false });
    video.addEventListener('error', () => { cineOn = false; root.classList.remove('cine-on', 'cine-ready'); measure(); });
    // iOS needs a user gesture before a muted video will seek reliably
    const unlock = () => { video.play().then(() => video.pause()).catch(() => {}); };
    addEventListener('touchstart', unlock, { once: true, passive: true });
    addEventListener('pointerdown', unlock, { once: true });
  }

  // ---- smooth scroll (skipped entirely for reduced motion) ----
  // Created only after .cine-on is set, so it measures the full-length film layout.
  if (!reduce) {
    lenis = new Lenis({ lerp: 0.12, smoothWheel: true, anchors: { offset: 0 } });
  }

  // ---- layout ----
  let vh = innerHeight;
  let maxScroll = 1;
  function measure() {
    vh = innerHeight;
    for (const c of chapters) { c.top = c.el.offsetTop; c.h = c.el.offsetHeight; }
    maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    lenis?.resize();
  }
  measure();
  addEventListener('resize', () => { measure(); pickSource(); });
  addEventListener('load', measure);
  document.fonts?.ready.then(measure);

  // ---- per-frame update ----
  let cur = 0;          // film time we are displaying
  let lastSet = -1;
  let current = '';

  function filmTarget(y: number): number {
    for (let i = chapters.length - 1; i >= 0; i--) {
      const c = chapters[i];
      if (y >= c.top || i === 0) {
        const p = clamp((y - c.top) / Math.max(1, c.h - (c.final ? vh : 0)));
        return c.t0 + (c.t1 - c.t0) * clamp(p / c.hold);
      }
    }
    return 0;
  }

  function update() {
    const y = lenis ? lenis.scroll : scrollY;

    if (bar) bar.style.transform = `scaleX(${clamp(y / maxScroll)})`;

    // copy visibility per chapter (only while film mode is on)
    let active = chapters[0].id;
    for (let i = 0; i < chapters.length; i++) {
      const c = chapters[i];
      const pv = (y - c.top) / Math.max(1, c.h - vh); // 0..1 while the stage is pinned
      if (y + vh * 0.5 >= c.top) active = c.id;
      if (!cineOn) continue;
      const first = i === 0;
      const isMenu = c.id === 'menu';
      // fully visible by the time the stage pins (pv = 0), so nav jumps land on readable content
      const inA = isMenu ? -0.12 : -0.2, inB = 0;
      const outA = isMenu ? 0.9 : 0.8, outB = isMenu ? 0.99 : 0.97;
      const o = (first ? 1 : smooth(inA, inB, pv)) * (c.final ? 1 : 1 - smooth(outA, outB, pv));
      for (const el of c.copies) {
        el.style.setProperty('--o', o.toFixed(3));
        // faded-out copy must not catch clicks; keyboard focus still reaches it
        // (see the focusin handler below, which scrolls the chapter into view)
        el.toggleAttribute('data-hidden', o < 0.02);
      }
      for (const s of c.scrims) s.style.setProperty('--o', o.toFixed(3));
    }
    if (active !== current) {
      current = active;
      for (const a of navLinks) a.setAttribute('aria-current', String(a.dataset.target === active));
    }

    // film: ease toward the scroll target, then stop exactly on it
    if (cineOn && video && video.readyState >= 1) {
      const target = filmTarget(y);
      const diff = target - cur;
      cur = Math.abs(diff) < 0.004 ? target : cur + diff * 0.22;
      const dur = video.duration || 33;
      const t = clamp(cur, 0, dur - 0.04);
      if (!video.seeking && Math.abs(t - lastSet) > 1 / 60) { video.currentTime = t; lastSet = t; }
    }
  }

  function frame(time: number) {
    lenis?.raf(time);
    update();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // keyboard: tabbing into a chapter whose copy is faded out scrolls that chapter into view
  for (const c of chapters) {
    c.el.addEventListener('focusin', () => {
      if (!cineOn || !c.copies.some((el) => el.hasAttribute('data-hidden'))) return;
      const y = c.top + 2;
      if (lenis) lenis.scrollTo(y, { immediate: true }); else scrollTo(0, y);
    });
  }

  // keep the film in sync when anchors jump without Lenis (reduced motion)
  if (!lenis) addEventListener('scroll', update, { passive: true });

  // expose for QA in the console
  (window as any).__cinema = { chapters, get time() { return cur; }, get on() { return cineOn; }, lenis };
}
