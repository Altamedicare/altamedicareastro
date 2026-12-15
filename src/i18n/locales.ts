// src/i18n/locales.ts — locale registry + pure URL helpers.
//
// Ported from vernalmedicareastro (v2 of the multilingual framework — see
// I18N-PORT-LOG.md for the change classification). Master language is English
// at the root (/page.html); other locales are prefixed (/es/page.html). This
// file is data + pure functions only — safe to import from anywhere, including
// getStaticPaths' isolated prerender chunk.

export interface LocaleMeta {
  /** URL prefix + content directory name. */
  code: string;
  /** Native name, shown in the language switcher. */
  name: string;
  /** og:locale value. */
  ogLocale: string;
  /** hreflang attribute value. */
  hreflang: string;
}

export const LOCALES = [
  { code: 'en', name: 'English', ogLocale: 'en_US', hreflang: 'en' },
  { code: 'es', name: 'Español', ogLocale: 'es_US', hreflang: 'es' },
] as const satisfies readonly LocaleMeta[];

export const DEFAULT_LOCALE = 'en';
export type Locale = (typeof LOCALES)[number]['code'];

export function getLocaleMeta(code: string): LocaleMeta {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}

/** First path segment → locale ("/es/x.html" → 'es'; "/x.html" → 'en').
 *  Strips a trailing .html so the locale home at /es.html also parses. */
export function getLangFromUrl(url: URL): Locale {
  const seg = url.pathname.split('/').filter(Boolean)[0]?.replace(/\.html$/, '');
  const hit = LOCALES.find((l) => l.code === seg && l.code !== DEFAULT_LOCALE);
  return (hit?.code ?? DEFAULT_LOCALE) as Locale;
}

/** Content key for the current URL: locale prefix + .html stripped; "" → "index".
 *  ("/es/turning-65.html" → "turning-65", "/" → "index"). */
export function pageSlugFromUrl(url: URL): string {
  const segs = url.pathname.split('/').filter(Boolean);
  const first = segs[0]?.replace(/\.html$/, '');
  if (first && LOCALES.some((l) => l.code === first && l.code !== DEFAULT_LOCALE)) segs.shift();
  const rest = segs.join('/').replace(/\.html$/, '');
  return rest === '' ? 'index' : rest;
}

// ── UI-chrome dictionary (shared layout strings — NOT page body copy) ────────
// Page copy lives in src/i18n/content/{locale}/{page}.json; strings that the
// shared layouts render (headings, labels, aria, CTA defaults, …) live here,
// flat, with master fallback. Partial dictionaries per locale are fine.
//
// INVARIANT: every `en` value must be byte-identical to the component literal
// it replaces — English output must not change. Entries are added during the
// chrome-localization milestone (Phase 1), each verified against the literal
// it replaces. Do NOT bulk-copy entries from another site's dictionary.
export const strings = {
  en: {
    'switcher.label': 'Language',
    // Header (MainLayout.astro)
    'logo.alt': 'AltaMedicare logo',
    'nav.aria': 'Main navigation',
    'nav.home': 'Home',
    'nav.basics': 'Medicare Basics',
    'nav.plans': 'Plans',
    'nav.ma': 'Medicare Advantage',
    'nav.supplement': 'Medicare Supplement',
    'nav.pdp': 'Prescription Drug Plans',
    'nav.dual': 'Dual Eligible / Medicaid',
    'nav.dvh': 'Dental, Vision, Hearing',
    'nav.tools': 'Tools',
    'nav.calcEligibility': 'Medicare Eligibility Calculator',
    'nav.calcIrmaa': 'IRMAA Calculator',
    'nav.calcPenalty': 'Late Enrollment Penalty Calculator',
    'nav.calcDrugCost': 'Drug Cost Calculator',
    'nav.allTools': 'All Medicare Tools &rarr;', // rendered via set:html
    'nav.drugSavings': 'Drug Savings',
    'nav.rx': 'Prescription Assistance',
    'nav.rxFinder': 'Help Paying for Prescription Drugs',
    'nav.rxAll': 'All Medications',
    'nav.rxReview': 'Free Prescription Review',
    'nav.rxExtraHelp': 'Medicare Extra Help',
    'nav.turning65': 'Turning 65',
    'nav.news': 'Medicare News',
    'nav.about': 'About Bret',
    'nav.contact': 'Contact',
    'header.searchAria': 'Search the site',
    'header.callAria': 'Call AltaMedicare',
    'header.menuAria': 'Toggle menu',
    'header.reviewLabel': 'Review us on Google',
    'header.reviewAria': 'Review us on Google (opens in a new tab)',
    // Footer
    'footer.blurb': 'Trusted Medicare education and guidance from a licensed agent. Based in Alpine, Utah; licensed in Utah, Arizona, Colorado, Idaho, Nevada, and Wyoming.',
    'footer.plansHeading': 'Plans',
    'footer.resourcesHeading': 'Resources',
    'footer.contactHeading': 'Contact',
    'footer.blog': 'Medicare Blog',
    'footer.faq': 'Medicare FAQ',
    'footer.utah': 'Medicare in Utah',
    // The two primary markets get a sitewide crawlable link; the other county
    // hubs stay reachable from /utah. Before this, each county hub had inbound
    // links from exactly two pages (the state hub and its own MA child).
    'footer.utahCounty': 'Medicare in Utah County',
    'footer.slCounty': 'Medicare in Salt Lake County',
    'home.countyLead': 'Local Medicare guides:',
    'home.statesLead': 'Also licensed in:',
    'footer.tools': 'Medicare Tools',
    'footer.schedule': 'Schedule a Call',
    'footer.hours': 'Mon–Fri: 9am–6pm MT',
    'footer.rights': 'AltaMedicare. All rights reserved. · Bret Swope, Licensed Insurance Agent',
    // Location hub → county links. Framing only; county names come from places.ts.
    'location.countiesH2': 'Medicare by county',
    'location.countiesIntro': 'Plan availability and provider networks change from one county to the next. Pick yours for local detail:',
    // Hub-only states (Place.kind 'hub'): Bret is licensed there but not local.
    'location.statesH2': 'Other states we serve',
    'location.statesIntro': 'Bret Swope is also licensed to help people on Medicare in these states:',
    'location.guideMa': 'Read the full guide: Medicare Advantage &rarr;',
    'location.guideMs': 'Read the full guide: Medicare Supplement (Medigap) &rarr;',
    'location.guidePd': 'Read the full guide: Part D prescription drug plans &rarr;',
    'location.ctaRemoteH2': 'Medicare help in {placeName}',
    'location.ctaRemoteText': 'Bret Swope is a licensed Medicare agent who works with {placeName} residents by phone and video &mdash; no bots, no pressure, no cost to you. Get clear answers or compare plans on your own.',
    // FAQ hub → guide pages.
    'faqHub.moreLead': 'Looking for the full guides instead? Read',
    'faqHub.moreOr': 'or run the numbers with the',
    // Ask Bret chat
    'chat.bubbleAria': 'Ask Bret a question',
    'chat.bubble': 'Ask Bret',
    'chat.closeAria': 'Close chat',
    'chat.heading': 'Have a Medicare question?',
    'chat.sub': 'Bret personally responds — usually within a few hours.',
    'chat.pick': "Pick the option that's easiest for you:",
    'chat.call': 'Call {phone}',
    'chat.email': 'Email Bret',
    'chat.noBots': 'No automated bots — just a real Utah Medicare agent.',
    // Search modal shell (runtime search-UI strings inside the inline script
    // remain English for now — documented boundary, see I18N-PORT-LOG.md)
    'search.modalAria': 'Search AltaMedicare',
    // HelpfulTools band (HelpfulTools.astro — P2.2)
    'tools.eyebrow': 'Free tools',
    'tools.h2': 'Helpful Medicare Tools',
    'tools.intro': 'Quick, interactive calculators to help you plan with confidence.',
    'tools.open': 'Open tool',
    'tools.seeAll': 'See all Medicare tools',
    'crumb.aria': 'Breadcrumb',
  },
  es: {
    'switcher.label': 'Idioma',
    'logo.alt': 'Logotipo de AltaMedicare',
    'nav.aria': 'Navegación principal',
    'nav.home': 'Inicio',
    'nav.basics': 'Conceptos básicos de Medicare',
    'nav.plans': 'Planes',
    'nav.ma': 'Medicare Advantage',
    'nav.supplement': 'Seguro Suplementario de Medicare',
    'nav.pdp': 'Planes de medicamentos recetados',
    'nav.dual': 'Doble elegibilidad / Medicaid',
    'nav.dvh': 'Dental, visión y audición',
    'nav.tools': 'Herramientas',
    'nav.calcEligibility': 'Calculadora de elegibilidad para Medicare',
    'nav.calcIrmaa': 'Calculadora de IRMAA',
    'nav.calcPenalty': 'Calculadora de multas por inscripción tardía',
    'nav.calcDrugCost': 'Calculadora de costos de medicamentos',
    'nav.allTools': 'Todas las herramientas de Medicare &rarr;',
    'nav.drugSavings': 'Ahorros en medicamentos',
    'nav.rx': 'Asistencia con recetas',
    'nav.rxFinder': 'Ayuda para pagar sus medicamentos',
    'nav.rxAll': 'Todos los medicamentos',
    'nav.rxReview': 'Revisión gratuita de recetas',
    'nav.rxExtraHelp': 'Ayuda Adicional de Medicare',
    'nav.turning65': 'Cumplir 65 años',
    'nav.news': 'Noticias de Medicare',
    'nav.about': 'Acerca de Bret',
    'nav.contact': 'Contacto',
    'header.searchAria': 'Buscar en el sitio',
    'header.callAria': 'Llamar a AltaMedicare',
    'header.menuAria': 'Abrir o cerrar el menú',
    'header.reviewLabel': 'Califíquenos en Google',
    'header.reviewAria': 'Califíquenos en Google (se abre en una pestaña nueva)',
    'footer.blurb': 'Educación y orientación de confianza sobre Medicare de un agente con licencia. Con sede en Alpine, Utah; con licencia en Utah, Arizona, Colorado, Idaho, Nevada y Wyoming.',
    'footer.plansHeading': 'Planes',
    'footer.resourcesHeading': 'Recursos',
    'footer.contactHeading': 'Contacto',
    'footer.blog': 'Blog de Medicare',
    'footer.faq': 'Preguntas frecuentes de Medicare',
    'footer.utah': 'Medicare en Utah',
    'footer.utahCounty': 'Medicare en Utah County',
    'footer.slCounty': 'Medicare en Salt Lake County',
    'home.countyLead': 'Guías locales de Medicare:',
    'home.statesLead': 'También con licencia en:',
    'footer.tools': 'Herramientas de Medicare',
    'footer.schedule': 'Agendar una llamada',
    'footer.hours': 'Lun–Vie: 9am–6pm MT',
    'footer.rights': 'AltaMedicare. Todos los derechos reservados. · Bret Swope, agente de seguros con licencia',
    'location.countiesH2': 'Medicare por condado',
    'location.countiesIntro': 'La disponibilidad de planes y las redes de proveedores cambian de un condado a otro. Elija el suyo para ver los detalles locales:',
    'location.statesH2': 'Otros estados donde atendemos',
    'location.statesIntro': 'Bret Swope también tiene licencia para ayudar a las personas con Medicare en estos estados:',
    'location.guideMa': 'Lea la guía completa: Medicare Advantage &rarr;',
    'location.guideMs': 'Lea la guía completa: Seguro Suplementario de Medicare (Medigap) &rarr;',
    'location.guidePd': 'Lea la guía completa: planes de medicamentos recetados de la Parte D &rarr;',
    'location.ctaRemoteH2': 'Ayuda con Medicare en {placeName}',
    'location.ctaRemoteText': 'Bret Swope es un agente de Medicare con licencia que trabaja con los residentes de {placeName} por teléfono y por video &mdash; sin robots, sin presión y sin costo para usted. Obtenga respuestas claras o compare planes por su cuenta.',
    'faqHub.moreLead': '¿Prefiere las guías completas? Lea',
    'faqHub.moreOr': 'o haga los cálculos con las',
    'chat.bubbleAria': 'Hágale una pregunta a Bret',
    'chat.bubble': 'Pregúntele a Bret',
    'chat.closeAria': 'Cerrar el chat',
    'chat.heading': '¿Tiene una pregunta sobre Medicare?',
    'chat.sub': 'Bret responde personalmente — normalmente en unas pocas horas.',
    'chat.pick': 'Elija la opción que le resulte más fácil:',
    'chat.call': 'Llame al {phone}',
    'chat.email': 'Envíele un correo a Bret',
    'chat.noBots': 'Sin robots automatizados — solo un verdadero agente de Medicare en Utah.',
    'search.modalAria': 'Buscar en AltaMedicare',
    'tools.eyebrow': 'Herramientas gratuitas',
    'tools.h2': 'Herramientas útiles de Medicare',
    'tools.intro': 'Calculadoras rápidas e interactivas para ayudarle a planificar con confianza.',
    'tools.open': 'Abrir herramienta',
    'tools.seeAll': 'Ver todas las herramientas de Medicare',
    'crumb.aria': 'Ruta de navegación',
  },
} as const;

export type StringKey = keyof typeof strings.en;

/** Chrome-string translator with master fallback and {var} interpolation. */
export function t(
  key: StringKey,
  locale: string = DEFAULT_LOCALE,
  vars?: Record<string, string | number>,
): string {
  const dict = (strings as unknown as Record<string, Record<string, string>>)[locale];
  let s = dict?.[key] ?? strings.en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

// ── Data-driven label translations ───────────────────────────────────────────
// Some chrome text is DATA, not a component literal: nav labels, the tool
// registry titles in consts.ts, category titles. Their authoritative source
// stays the data module (English); translations live here, keyed by the exact
// English string, with fallback to English. (Miss = English shown — never an
// error, matching the master-fallback rule.) Populated during Phase 1 chrome
// localization; empty until then.
const LABELS: Record<string, Record<string, string>> = {
  es: {
    // HelpfulTools band inline data (HelpfulTools.astro — P2.2)
    'Eligibility Calculator': 'Calculadora de elegibilidad',
    'IRMAA Calculator': 'Calculadora de IRMAA',
    'Late Enrollment Penalty': 'Multa por inscripción tardía',
    "See when you're eligible and your enrollment dates.": 'Vea cuándo es elegible y sus fechas de inscripción.',
    'Estimate your Part B & Part D premiums.': 'Estime sus primas de la Parte B y la Parte D.',
    'See if delaying could raise your premiums.': 'Vea si retrasarse podría aumentar sus primas.',
    // consts.ts TOOLS registry (P2.2 — consumers wrap in P2.3 faq chips /
    // P2.5 location tools; en keys must stay byte-identical to consts.ts)
    'Late Penalty Calculator': 'Calculadora de multas por inscripción tardía',
    'Drug Cost Calculator': 'Calculadora de costos de medicamentos',
    'Timeline Calculator': 'Calculadora de cronograma',
    'Enrollment Countdown': 'Cuenta regresiva de inscripción',
    'Cost Estimator': 'Estimador de costos',
    'Formulary Lookup': 'Consulta de formulario',
    'Drug Assistance Finder': 'Buscador de ayuda para medicamentos',
    'Medicare Plan Quiz': 'Cuestionario de planes de Medicare',
    'Medicare Glossary': 'Glosario de Medicare',
    'Estimate your Part B & Part D premiums by income.': 'Estime sus primas de la Parte B y la Parte D según sus ingresos.',
    'See if delaying could raise your premiums for life.': 'Vea si retrasarse podría aumentar sus primas de por vida.',
    'Estimate medication costs and generic alternatives.': 'Estime costos de medicamentos y alternativas genéricas.',
    'Visualize your enrollment windows and deadlines.': 'Visualice sus ventanas y fechas límite de inscripción.',
    'A live countdown to your enrollment deadlines.': 'Una cuenta regresiva en vivo hacia sus fechas límite de inscripción.',
    'Estimate total annual costs and compare coverage.': 'Estime los costos anuales totales y compare coberturas.',
    'Search drugs for typical Part D coverage & rules.': 'Busque la cobertura y las reglas típicas de la Parte D para sus medicamentos.',
    'Find grants & programs to help pay for costly drugs.': 'Encuentre subvenciones y programas que ayudan a pagar medicamentos costosos.',
    'Answer 7 questions to find a coverage type that fits.': 'Responda 7 preguntas para encontrar el tipo de cobertura adecuado.',
    '100+ Medicare terms in plain English.': 'Más de 100 términos de Medicare en lenguaje sencillo.',
  },
};

/** Translate a data-driven label (nav item, tool title, category name) for a
 *  locale; returns the English label unchanged when no translation exists. */
export function localizeLabel(label: string, locale: string): string {
  if (locale === DEFAULT_LOCALE) return label;
  return LABELS[locale]?.[label] ?? label;
}
