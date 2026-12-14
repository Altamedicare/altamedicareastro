// Location framework. The Utah + county pages render from these `Place` objects
// via the reusable components in src/components/location/. Every location inherits
// the SAME components — add a Place below and four 3-line route files, nothing else.

export interface Place {
  /** Display name, e.g. "Utah" or "Salt Lake County". */
  name: string;
  /** Path under root (no leading slash, no .html). Hub = /<slug>.html, sub-pages = /<slug>/<type>.html. */
  slug: string;
  /** 'hub' = a state we are licensed in that gets ONE page (its hub) and no
   *  Medicare Advantage / Medigap / Part D sub-pages. Those sub-page templates
   *  carry Utah-specific facts (Utah Insurance Department rating rules, Utah's
   *  Part D contracts, Utah county data), so reusing them for another state
   *  would publish wrong information. Every `kind === 'state'` check in the
   *  codebase therefore still means "Utah-style full cluster". */
  kind: 'state' | 'county' | 'hub';
  /** For counties: the state they sit in (drives the breadcrumb up-link). */
  stateName?: string;
}

export const UTAH: Place = { name: 'Utah', slug: 'utah', kind: 'state' };

// Utah counties — they inherit the same four components, nested under /utah/.
export const SALT_LAKE_COUNTY: Place  = { name: 'Salt Lake County', slug: 'utah/salt-lake-county', kind: 'county', stateName: 'Utah' };
export const UTAH_COUNTY: Place        = { name: 'Utah County',       slug: 'utah/utah-county',      kind: 'county', stateName: 'Utah' };
export const DAVIS_COUNTY: Place       = { name: 'Davis County',      slug: 'utah/davis-county',     kind: 'county', stateName: 'Utah' };
export const WEBER_COUNTY: Place       = { name: 'Weber County',      slug: 'utah/weber-county',     kind: 'county', stateName: 'Utah' };
export const WASHINGTON_COUNTY: Place  = { name: 'Washington County', slug: 'utah/washington-county', kind: 'county', stateName: 'Utah' };

// Other states Bret is licensed in (confirmed by the owner 2026-12-14). Hub
// page only — see the 'hub' kind above. Alphabetical.
export const ARIZONA: Place  = { name: 'Arizona',  slug: 'arizona',  kind: 'hub' };
export const COLORADO: Place = { name: 'Colorado', slug: 'colorado', kind: 'hub' };
export const IDAHO: Place    = { name: 'Idaho',    slug: 'idaho',    kind: 'hub' };
export const NEVADA: Place   = { name: 'Nevada',   slug: 'nevada',   kind: 'hub' };
export const WYOMING: Place  = { name: 'Wyoming',  slug: 'wyoming',  kind: 'hub' };
export const OTHER_STATES: Place[] = [ARIZONA, COLORADO, IDAHO, NEVADA, WYOMING];

/** Every published location. Add a Place here (plus its four route files) and it
 *  automatically appears in the sitemap. */
export const PLACES: Place[] = [
  UTAH,
  SALT_LAKE_COUNTY,
  UTAH_COUNTY,
  DAVIS_COUNTY,
  WEBER_COUNTY,
  WASHINGTON_COUNTY,
  ...OTHER_STATES,
];

/** Hub URL for a place, e.g. "/utah.html" or "/utah/davis-county.html". */
export const hubHref = (p: Place) => `/${p.slug}`;
/** Sub-page URL, e.g. "/utah/medicare-advantage.html". */
export const pageHref = (p: Place, type: 'medicare-advantage' | 'medicare-supplement' | 'part-d') =>
  `/${p.slug}/${type}`;

export interface Crumb { name: string; href: string; }

/** State hub URL for a county (the slug minus its last segment), else null. */
export const parentStateHub = (p: Place): string | null =>
  p.kind === 'county' ? `/${p.slug.split('/').slice(0, -1).join('/')}` : null;

/** Breadcrumb trail for a location page. Counties nest under their state hub.
 *  `leaf` is the current sub-page (omit on the hub page itself). */
export function trail(place: Place, leaf?: Crumb): Crumb[] {
  const crumbs: Crumb[] = [{ name: 'Home', href: '/' }];
  const parent = parentStateHub(place);
  if (place.kind === 'county' && place.stateName && parent) {
    crumbs.push({ name: `Medicare in ${place.stateName}`, href: parent });
  }
  crumbs.push({ name: `Medicare in ${place.name}`, href: hubHref(place) });
  if (leaf) crumbs.push(leaf);
  return crumbs;
}

// ── i18n accessor (P2.5, ADR-002): location copy lives in
// src/i18n/shared/location/{locale}.json — one set of {placeName} templates
// serves every place. Operational Place data above never translates.
import { getSharedModule } from '../i18n/shared';

export interface LocationFaq { q: string; a: string }
export interface LocationPageCopy {
  title: string; description: string; crumbLeaf?: string; h1: string; ledeHtml: string;
  toolsHeading: string; toolsSub: string; faqHeading: string; faqs: LocationFaq[];
  [key: string]: unknown;
}
export interface LocationCopy {
  shell: {
    crumbPlace: string; faqDefaultHeading: string; ctaH2: string; ctaTextHtml: string;
    ctaTalk: string; ctaCompare: string; ctaCall: string;
  };
  overview: LocationPageCopy;
  advantage: LocationPageCopy;
  supplement: LocationPageCopy;
  partd: LocationPageCopy;
}
export const getLocationCopy = (locale?: string): LocationCopy =>
  getSharedModule<LocationCopy>('location', locale);

/** Resolve a location URL slug (hub or sub-page) to its Place + page type. */
export function placeFromSlug(slug: string): { place: Place; pageType: 'hub' | 'medicare-advantage' | 'medicare-supplement' | 'part-d' } | undefined {
  const hub = PLACES.find((p) => p.slug === slug);
  if (hub) return { place: hub, pageType: 'hub' };
  const m = slug.match(/^(.*)\/(medicare-advantage|medicare-supplement|part-d)$/);
  if (!m) return undefined;
  const place = PLACES.find((p) => p.slug === m[1]);
  return place ? { place, pageType: m[2] as 'medicare-advantage' | 'medicare-supplement' | 'part-d' } : undefined;
}
