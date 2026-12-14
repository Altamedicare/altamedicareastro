# AltaMedicare — SEO Recovery Report

Date: 2026-12-14. Scope: Utah County and Salt Lake County, plus statewide.
Status: changes are in the working tree only. Nothing committed, pushed, or deployed.

How evidence is labelled: **Measured** = checked directly today (live site, build output,
Google results, Keyword Planner). **Not available** = needs Search Console or owner input.
No Search Console figure in this report is new: neither the Supermetrics connector nor the
Google login available in this session has the `altamedicare.com` property.

---

## 1. Technical SEO audit

Live crawl of all 218 sitemap URLs with a Googlebot user agent (Measured).

| # | Severity | Finding | Evidence | Action |
|---|---|---|---|---|
| 1 | **High** | Business details disagree between the site and Google | Site + schema: (435) 292-5548, Mon–Fri 9–6, Alpine. Google Business Profile: (801) 368-0700, closes 5 PM. Google's AI Overview for the brand query reports both phones and both sets of hours. MapQuest lists "Alta Medicare — Lehi, UT 84043" | **Owner decision** (Bret): which phone, hours, and town are canonical. Then make site, schema, GBP, and directories identical. Not changed here |
| 2 | **High** | County hubs were near-duplicates | `/utah/utah-county` and `/utah/salt-lake-county` rendered the same template with the county name swapped (1,410 words each). Untouched pair Davis vs Weber share 74% of 8-word phrases. The Utah County hub did not appear in a `site:altamedicare.com/utah` query while the other four hubs did | **Fixed** for the two target counties (shared phrases now 39%). Davis, Weber, Washington remain template-only: see §4 |
| 3 | **High** | County hubs were nearly orphaned | Each hub had inbound links from 2 pages (the state hub and its own Medicare Advantage child). Homepage linked only to `/utah` | **Fixed**: footer + homepage links. Now 172 inbound pages each (EN), 50 (ES) |
| 4 | Medium | Sitemap listed 4 noindex pages | `/medicare-news/category/*` carry `noindex, follow` but were in `sitemap.xml` | **Fixed**: removed from sitemap (218 → 214 URLs) |
| 5 | Medium | The agent entity was referenced but never defined | Blog and news schema cite `about.html#bret-swope`; `/about` had no Person markup | **Fixed**: `ProfilePage` + `Person` on `/about`; organization `founder` points to it |
| 6 | Medium | Business schema not linked to the Google Business Profile | No `sameAs` | **Fixed**: `sameAs` → the profile's Maps URL (verified to be the profile whose website is altamedicare.com) |
| 7 | Medium | Two pages compete for the largest keyword | `/medicare-advantage` is titled "Medicare Advantage Plans Utah"; `/utah/medicare-advantage` is "Medicare Advantage in Utah". "medicare advantage plans utah" = 320 searches/month | **Not changed.** Needs the Search Console query→page report to see which URL Google prefers before retitling either |
| 8 | Medium | GBP primary category is "Insurance broker" | Every business in the local pack for "medicare agent utah county / salt lake county" is "Health insurance agency" | Owner action in GBP (§8) |
| 9 | Low | `robots.txt` is partly overridden by Cloudflare | Cloudflare's managed block is prepended; it disallows GPTBot, ClaudeBot, Google-Extended and others, so the repo's `Allow` lines for those bots do nothing. Googlebot and Bingbot are **not** blocked | Dashboard decision (AI Crawl Control → Manage robots.txt). No effect on Google Search |
| 10 | Low | Redirect chains on non-canonical forms | `http://www…` → `https://www…` → `https://altamedicare.com/…`; `www…/page.html` → apex `.html` → extensionless | Optional Cloudflare rule to go straight to the final URL |
| 11 | Low | Long titles | 119 of 218 titles exceed 65 characters (mostly tools and county pages) | County hub titles shortened to 54–59. Others left; Google truncates, it does not penalize |
| 12 | Low | Images cached 4 hours, large hero images | `Teton1.webp` 218 KB, `teton3.webp` 354 KB, `Cache-Control: max-age=14400` | See §"Performance" below |

Checked and clean (Measured): all 218 URLs return 200; every canonical is self-referencing
and matches its sitemap URL; no `noindex` on any page meant to rank; no `X-Robots-Tag`;
exactly one H1 per page; no duplicate titles or descriptions; bogus URLs return a real 404;
`http` and `www` both redirect to `https://altamedicare.com`; `.html` and trailing-slash
forms 308 to the extensionless URL; content is in the server HTML (static Astro output, no
client rendering); hreflang present on translated pages; Bingbot user agent gets 200.

### Performance (Measured, lab only)

PageSpeed Insights API was over quota, so there are no Core Web Vitals field numbers here.
Transfer sizes: homepage HTML 18 KB, CSS 49 KB (Brotli, one render-blocking file, 246 KB
uncompressed), JS 13 KB loaded at end of body, Font Awesome already subset and self-hosted.
Nothing here explains a visibility problem. Worth doing later: re-encode the two large hero
images, and add a `_headers` file with a long cache lifetime for `/fonts/` and versioned
assets. Not changed, to avoid touching the visual design without field data.

---

## 2. Indexing diagnosis

**Google has indexed the site.** `site:altamedicare.com` returns about 94 results plus
omitted near-duplicates; the homepage, core service pages, `/utah`, four of five county
hubs, and all five county Medicare Advantage pages are present. Brand queries return the
site first with an AI Overview built from it.

So the visibility problem is not crawling or indexing. Based on available evidence it is:

1. **Local queries are answered by the map pack, and AltaMedicare is not in it.** For
   "medicare agent utah county" and "medicare agent salt lake county" Google shows three
   Business Profiles with 35 to 2,800 reviews, all categorized "Health insurance agency".
   AltaMedicare's profile has 39 reviews (5.0), category "Insurance broker", and a phone and
   hours that differ from the website.
2. **The organic results under the pack are directories and established agencies.** The
   site has little outside recognition (no confirmed listings or links were found; this
   needs a backlink check to quantify).
3. **The pages meant for these counties did not say anything county-specific** (finding 2)
   and were barely linked (finding 3).
4. **Low demand for the exact phrases.** See §3.

Last Search Console data on record (2026-08-11 export): 106 impressions and 1 click in 49
days. Whether that changed during the fall enrollment period is **Not available**.

---

## 3. Keyword strategy

Google Ads Keyword Planner, location Utah, average monthly searches (Measured). "—" means
Google reports no measurable volume.

| Keyword | Searches/mo | Target page |
|---|---|---|
| medicare utah | 480 | `/utah` |
| medicare advantage plans utah | 320 | `/utah/medicare-advantage` or `/medicare-advantage` (finding 7) |
| select health medicare advantage | 260 | none; brand term, do not target |
| medicare agent near me / medicare broker near me | 70 each | Business Profile |
| medicare insurance agent near me, medicare help near me, medicare plans utah | 50 each | Business Profile, `/utah` |
| medicare supplement plans utah, how to apply for medicare in utah, medicare advisor near me | 40 each | `/utah/medicare-supplement`, `/turning-65` |
| best medicare advantage plans in utah, utah ship medicare | 20 each | `/utah/medicare-advantage`; county hubs (SHIP sections) |
| medicare agent utah, medicare supplement utah, medigap utah, medicare part d utah, utah medicare savings program | 10 each | existing `/utah/*` pages and blog |
| every "medicare agent/insurance/help + Utah County or Salt Lake County" phrase | — | county hubs |
| every "medicare agent + city" phrase (Provo, Orem, Lehi, American Fork, Spanish Fork, Salt Lake City, Sandy, Draper, South Jordan, West Jordan, Murray) | — | none |

Reading: people looking for a local agent type "near me", which Google resolves by
location through the map pack. County and city names in the query are rare enough that
Google reports nothing. Priorities follow from that:

1. Business Profile (captures the "near me" demand in both counties).
2. Statewide pages for "medicare utah" and "medicare advantage plans utah".
3. The two county hubs, for the long tail and as the local evidence behind the profile.
4. Informational articles that already exist (enrollment, Extra Help, Medicaid in Utah).

---

## 4. Location page inventory

| URL | Status | Assessment |
|---|---|---|
| `/utah` | exists, indexed | Statewide hub. Unchanged |
| `/utah/medicare-advantage`, `/utah/medicare-supplement`, `/utah/part-d` | exist, indexed | Genuinely Utah-specific (CMS and Utah Insurance Department facts). Unchanged |
| `/utah/utah-county` | exists; not seen in `site:` results | **Rewritten**: own title, H1, five local sections, four local FAQs, Service schema |
| `/utah/salt-lake-county` | exists, indexed | **Rewritten** on a different angle (widest plan choice, networks decide) |
| `/utah/{county}/medicare-advantage` ×5 | exist, indexed | Already carry real per-county CMS data. Unchanged |
| `/utah/davis-county`, `/weber-county`, `/washington-county` | exist, indexed | Still template-only. Same treatment is available by adding an entry to `overview.local`; do it only with verified local facts |
| County Medigap and Part D pages | 301 to statewide pages | Correct: neither varies by county |
| City pages | none | **Deliberately not built.** No measurable search volume, no intent that differs from the county hub, and no first-hand local material to make each one distinct. They would be doorway pages under Google's spam policy. All 15 Utah County and several Salt Lake County cities are named on the hubs instead |

When a city page would be justified: Search Console shows real impressions for a city
query, and Bret can supply things only he knows about that city (which clinics his clients
there use, where he meets people, what they ask).

---

## 5. Implementation report

Modified (20 files, none created except this report):

| File | Change |
|---|---|
| `src/i18n/shared/location/en.json` | New `overview.local` array: Utah County and Salt Lake County title, description, H1, lede, sections, FAQs |
| `src/i18n/shared/location/es.json` | Spanish for the same. **Hand-written, needs native-speaker review** (SPANISH-STYLE.md rule 20) |
| `src/i18n/shared/masks.json` | Added `h2`, `parasHtml` to the location translate mask |
| `src/components/location/LocationOverview.astro` | Renders place-specific copy when present; `Service` schema on county hubs; local FAQs first |
| `src/layouts/MainLayout.astro` | Footer links to both county hubs; organization `sameAs` and `founder` `@id` |
| `src/components/content/HomePage.astro` | Links to both county hubs under "Why Utah Families Choose AltaMedicare" |
| `src/components/content/AboutPage.astro` | `ProfilePage` + `Person` schema |
| `src/i18n/locales.ts` | Three new strings (EN + ES) for the links above |
| `src/pages/sitemap.xml.ts` | Stops listing noindex news-category pages |
| `public/*.html` (11 tool pages) | Same organization schema update, so all pages stay identical |

Not touched: URLs, redirects, `robots.txt`, analytics, phone, hours, address, homepage title
and H1, service page titles, any existing copy.

Facts added to the county pages and their sources: Medicare Advantage organizations per
county (CMS July 2026 data already in `src/data/countyMedicareAdvantage.ts`); hospital
names and owners (each system's own site); SHIP agencies and phone numbers (magutah.gov,
saltlakecounty.gov); Medicaid/Medicare Savings Program applications (medicaid.utah.gov);
65+ population (Census Bureau Vintage 2025 county estimates file). Social Security office
locations could not be confirmed on ssa.gov (it blocked automated access), so the pages
name only the city and send readers to the SSA office locator.

**Bret should confirm before publishing:** that he meets clients "in person by appointment"
across both counties, and that "Alpine is our only location" is accurate given the Lehi
listing.

---

## 6. Structured data report

| Type | Where | Notes |
|---|---|---|
| `InsuranceAgency` | every page | One identical node on all 231 built HTML files. Now with `sameAs` (GBP) and `founder` → Person `@id` |
| `Person` in `ProfilePage` | `/about`, `/es/about` | New. Name, job title, photo, town, `worksFor` |
| `Service` | 5 county hubs (EN + ES) | New. `provider` → the agency, `areaServed` → the county. No per-county business entity |
| `FAQPage` | county hubs and others | Already present; now includes the local questions. Google no longer shows FAQ rich results, so this is descriptive only |
| `BreadcrumbList`, `WebSite`, `BlogPosting`, `NewsArticle` | unchanged | |

Validation: every JSON-LD block in the build parses (0 errors across 231 files) and each
page has exactly one organization node. Google's Rich Results Test and the Schema.org
validator were **not** run; they need the pages deployed or pasted in by hand.

---

## 7. Internal linking report

```
Homepage ──► /utah ──► 5 county hubs ──► county Medicare Advantage page
   │                        │                     └──► /utah/medicare-advantage
   ├──► Utah County hub ────┼──► /utah/medicare-supplement, /utah/part-d
   └──► Salt Lake Co. hub ──┤──► /turning-65, employer-coverage, Extra Help, MSP articles
Footer (every page) ──► both hubs      └──► /about, /contact, dual-eligible
Utah County hub ◄──► Salt Lake County hub
```

All of these are plain `<a href>` links in the server HTML. Build check: no broken internal
links. `/medicare-advantage` already links to all five county Medicare Advantage pages.

---

## 8. Search Console and owner action list

Needs Bret's Google account (or Rocco added as a user on the property):

1. Add roccordeluca@gmail.com as a user on the `altamedicare.com` Domain property.
2. Performance → last 3 months → export Queries, Pages, Countries, Devices. This answers
   finding 7 and gives the first post-enrollment-season baseline.
3. Pages (indexing) report → record counts for "Crawled – currently not indexed",
   "Discovered – currently not indexed", "Duplicate, Google chose different canonical".
4. URL Inspection on `/utah/utah-county`: is it indexed, and what canonical did Google pick?
5. After deploying: resubmit `sitemap.xml`; request indexing for the two county hubs and
   `/about`.
6. Manual actions and Security issues: confirm both are empty.
7. Generative AI report: note whether any page has impressions.
8. Leave the Search generative AI control on.

Bing: add the site in Bing Webmaster Tools (import from Search Console), submit the sitemap.
The site is technically ready; Bing access was not available to check indexing.

Google Business Profile (Bret):

1. Decide the canonical phone and hours, then make profile and website match (finding 1).
2. Change primary category to "Health insurance agency"; keep "Insurance broker" as secondary.
3. Service areas: Utah County, Salt Lake County, plus the others actually served.
4. Fill Services (Medicare Advantage, Medicare Supplement, Part D, turning-65 enrollment).
5. Fix or claim the MapQuest "Lehi" listing; claim Bing Places and Apple Business Connect
   with identical details.
6. Keep asking every client for a review. No incentives, no asking only happy clients.
7. Do not create a second profile for Salt Lake County.

---

## 9. 30 / 60 / 90-day roadmap

**Days 1–30**
- Resolve phone/hours/town and align site, schema, GBP, directories.
- Bret reviews the two county pages; native Spanish review; deploy.
- GBP category, service areas, services.
- Search Console access and baseline export; URL Inspection on the hubs.
- Bing Webmaster Tools; Bing Places; Apple Business Connect.

**Days 31–60**
- Read the Search Console query→page data; settle the Medicare Advantage title overlap.
- Listings where the business genuinely belongs: NABIP, local chamber (Alpine/Lehi/American
  Fork area), BBB. Same name, address, phone everywhere.
- One experience-led article from Bret's own client conversations (for example, what Utah
  County residents ask most when choosing between Select Health and a national carrier),
  reviewed against CMS marketing rules before publishing.
- Davis, Weber, Washington hubs: add local sections or leave as they are, based on demand.

**Days 61–90**
- Compare 28-day Search Console windows before and after deploy for the two hubs.
- Core Web Vitals field data from Search Console; act only if anything is not "Good".
- Revisit city pages only if city queries show impressions.
- January: update `src/data/figures.ts` and the county Medicare Advantage data for the new
  plan year; re-read the county copy, which cites the July 2026 CMS data by name.

Track monthly, from Search Console and GA4: impressions and clicks for the three keyword
groups in the brief (Utah County, Salt Lake County, statewide), indexed page count, GBP
calls and website clicks, contact-form submissions, phone-link clicks. No rankings or
indexing outcomes are promised.

---

## 10. Build and test results

| Command | Result |
|---|---|
| `npm run translate -- --check` | Pass: all translations mirror their master |
| `npm run build` (icon check, drug-data check, `astro build`, Pagefind) | Pass: 220 pages built, 212 indexed for site search |
| JSON-LD parse of all 231 built HTML files | Pass: 0 invalid blocks, 1 organization node per page |
| Sitemap: every URL has a built file, self-matching canonical, no noindex | Pass: 214 URLs |
| Internal link check on the build | Pass: no broken links |
| Visual check of `/utah/utah-county` in a local preview | Pass: layout intact |
| Google Rich Results Test, PageSpeed field data, Search Console checks | **Not run** (need deployment, quota, or account access) |

---

## Addendum (2026-12-14, later the same day): multi-state and AI-engine findings

The first batch above was committed and deployed (`7bfe9dd`). This addendum covers the
second batch, in the working tree only.

**Licensed states (owner-confirmed):** Utah, Wyoming, Colorado, Idaho, Nevada, Arizona.

**AI crawler access (Measured, live site, one request per user agent):**

| Crawler | Result |
|---|---|
| OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Bingbot | 200 |
| **PerplexityBot** | **403 at Cloudflare** |
| GPTBot, ClaudeBot (training) | 403 at Cloudflare |

Perplexity cannot read the site. Fix is in Bret's Cloudflare dashboard (AI Crawl Control /
Block AI bots): allow PerplexityBot. Blocking the two training crawlers is optional.
Bing indexing could not be verified; add the site to Bing Webmaster Tools.

**New pages:** `/arizona`, `/colorado`, `/idaho`, `/nevada`, `/wyoming` (+ `/es/…`). One
page per state, no sub-pages, because the Utah sub-page templates carry Utah-only facts.
Each page states that AltaMedicare is in Alpine, Utah, has no office in that state, and
works by phone and video. State-specific content and sources:

| State | Medigap birthday rule | Under-65 Medigap right | Other |
|---|---|---|---|
| Arizona | None (NAIC, May 2026) | Not required | Attained-age rate filings barred (R20-6-1101); 148 MA plans for 2027 (CMS) |
| Colorado | None (NAIC) | Required (3 CCR 702-4, Reg. 4-3-1) | 104 MA plans; some counties without a general MA drug plan (KFF) |
| Idaho | Yes, 63 days from birthday, since 2022-03-01 (IDAPA 18.04.10) | Required | Community rating for policies issued after 2022-02-28; Part D region shared with Utah |
| Nevada | Yes, from 1st of birthday month, 60+ days, since 2022-01-01 (NRS 687B.352) | Required since 2025-10-01 (NRS 687B.351) | 99.08% MA access (CMS) |
| Wyoming | Yes, 63 days from birthday, since 2025-06-01 (Ch. 35) | Not required | 8 MA plans for 2027, down from 14 (CMS) |

Plus each state's SHIP name and phone and its Medicaid application portal. Not used because
they could not be confirmed on a primary page: Nevada's Medicaid toll-free number, the
Colorado SHIP's parent agency, Colorado's Medigap rating rules.

**Other changes:** `Place.kind` gains `'hub'`; business schema `areaServed` lists all six
states (layout + 11 tool pages); homepage and every state hub link to the state pages;
`llms.txt` names the licensed states; sitemap now 224 URLs.

**Checks:** `translate --check` pass; `npm run build` pass (230 pages); JSON-LD parse pass on
241 files; no broken internal links; all sitemap URLs self-canonical and indexable.
State pages share 46–51% of 8-word phrases with each other (the federal explainer blocks
and the "how we work" paragraph are common); the Medigap, Medicare Advantage and counseling
sections are unique per state.

**Bret must confirm before publishing:** that he holds an active license AND carrier
appointments in each of the five states, that phone-and-video is how he serves them, and
that the plan-count and rule statements pass his carriers' compliance review. Spanish for
these pages is hand-written and needs a native-speaker read.

**What these pages will not do:** put AltaMedicare in the map pack outside Utah (that is
distance-based) or rank for bare "help with Medicare" against medicare.gov and national
brokers. They give Google and AI engines a factual, state-specific page to cite for
state-rule questions such as "Idaho Medigap birthday rule".
