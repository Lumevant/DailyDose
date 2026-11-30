/* ------------------------------------------------------------------
 * Site content and branch data.
 *
 * Every fact here comes from Daily Dose's own site, menus or published
 * press (see daily-dose-brand-brief.md). Nothing is invented: where a
 * fact is unknown (e.g. Cairo opening hours) the field is left empty
 * and the UI shows a neutral fallback.
 * ------------------------------------------------------------------ */
import menus from './menus.json';

export type Price = number | { hot: number | null; iced: number | null; blended: number | null } | { sizes: number[] };
export interface MenuItem { name: string; description: string | null; price: Price; needs_check?: boolean }
export interface MenuSection { section: string; note: string | null; columns: string | null; items: MenuItem[] }

export const SITE = {
  name: 'Daily Dose Coffee Roasters',
  headline: 'more than coffee.',
  subline: 'It’s a daily dose of everything good.',
  about: 'Speciality coffee, good food, and all the good stuff, daily.',
  roast: 'roasted in house, always.',
  signoff: 'see you tomorrow?',
  description:
    'Speciality coffee roasted in house. Menus, prices and directions for Daily Dose Coffee Roasters in El Gouna, Mivida, The Driive, O West and West El Balad.',
};

export const LINKS = {
  instagram: 'https://www.instagram.com/dailydose.coffeeroasters/',
  tiktok: 'https://www.tiktok.com/@dailydose.coffeeroasters',
  handle: '@dailydose.coffeeroasters',
};

export interface Branch {
  id: string;
  name: string;
  area: string;
  city: 'El Gouna' | 'Cairo';
  menuType: 'gouna' | 'cairo' | 'kiosk' | 'downtown';
  format: string;
  maps: string;
  hours?: string;          // only where published
  phone?: string;          // only where published
  talabat?: string;        // only where a verified listing exists
}

export const BRANCHES: Branch[] = [
  { id: 'abu-tig-marina', name: 'Abu Tig Marina', area: 'El Gouna', city: 'El Gouna', menuType: 'gouna', format: 'Café · the original',
    maps: 'https://maps.app.goo.gl/qZ8e1FSmnMoZ8xxM9', hours: 'Daily, 8 AM – 11 PM', phone: '+20 128 222 3684' },
  { id: 'mivida', name: 'Mivida', area: 'New Cairo', city: 'Cairo', menuType: 'cairo', format: 'Café',
    maps: 'https://maps.app.goo.gl/QeWSwuphXJHVDeLS9',
    talabat: 'https://www.talabat.com/egypt/restaurant/726616/daily-dose-tagammoa-5--emaar-mivida' },
  { id: 'the-driive', name: 'The Driive', area: 'New Cairo', city: 'Cairo', menuType: 'kiosk', format: 'Kiosk',
    maps: 'https://maps.app.goo.gl/uTDzv42kKGwhGaCH8' },
  { id: 'o-west', name: 'O West', area: '6th of October', city: 'Cairo', menuType: 'kiosk', format: 'Kiosk',
    maps: 'https://maps.app.goo.gl/LSo5REE3WjPdb9Bv6' },
  { id: 'west-el-balad', name: 'West El Balad', area: 'Cairo', city: 'Cairo', menuType: 'downtown', format: 'Café',
    maps: 'https://maps.app.goo.gl/maiARtv5r14a2a4c7' },
];

type MenuBranch = { id: string; sections: MenuSection[] };
const byId = new Map((menus as { branches: MenuBranch[] }).branches.map((b) => [b.id, b]));

export function menuFor(branchId: string): MenuSection[] {
  return byId.get(branchId)?.sections ?? [];
}

export const PRICE_NOTE = (menus as { price_note: string }).price_note;

/** "165", "165 / 170 / –", "110 / 125 / 140" */
export function formatPrice(p: Price): string {
  if (typeof p === 'number') return String(p);
  if ('sizes' in p) return p.sizes.join(' / ');
  return [p.hot, p.iced, p.blended].map((v) => (v == null ? '–' : String(v))).join(' / ');
}

/** Which of hot / iced / blended an item comes in. */
export function styles(p: Price): string[] {
  if (typeof p === 'number' || 'sizes' in p) return [];
  const out: string[] = [];
  if (p.hot != null) out.push('hot');
  if (p.iced != null) out.push('iced');
  if (p.blended != null) out.push('blended');
  return out;
}

/** Lowest price of an item, for "from" labels. */
export function fromPrice(p: Price): number {
  if (typeof p === 'number') return p;
  if ('sizes' in p) return Math.min(...p.sizes);
  return Math.min(...[p.hot, p.iced, p.blended].filter((v): v is number => v != null));
}

/** Find an item by (case-insensitive) name in a branch's menu. */
export function findItem(branchId: string, names: string[]): MenuItem | undefined {
  const wanted = names.map((n) => n.toLowerCase());
  for (const s of menuFor(branchId)) for (const it of s.items) if (wanted.includes(it.name.toLowerCase())) return it;
  return undefined;
}

/* The signature drinks shown in section 4. Each entry lists the name(s)
   the drink goes by across the different branch menus. */
export const SIGNATURES = [
  { title: 'spanish latte', names: ['Spanish Latte', 'Iced Spanish Latte'] },
  { title: 'salted caramel latte', names: ['Salted Caramel Latte'] },
  { title: 'pistachio latte', names: ['Pistachio Latte'] },
  { title: 'spanish matcha', names: ['Spanish Matcha'] },
  { title: 'pour over v60', names: ['Pour Over – V60', 'V60'] },
];

export const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
