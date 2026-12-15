export const languages = { de: 'Deutsch', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'de';

/**
 * Basis-Pfad der Website ohne abschließenden Slash: '' auf pnprotect.de,
 * '/pnprotect-website' in der GitHub-Pages-Vorschau (siehe astro.config.mjs).
 */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Hängt den Basis-Pfad vor einen absoluten Pfad, z. B. '/produkte/'. */
export const withBase = (path: string) => BASE + path;
/** Entfernt den Basis-Pfad wieder, z. B. für Vergleiche und kanonische URLs. */
export const stripBase = (path: string) => (BASE && path.startsWith(BASE) ? path.slice(BASE.length) || '/' : path);

/**
 * Seiten-Schlüssel → Pfad je Sprache.
 * Die Pfade entsprechen der bisherigen WordPress-Struktur, damit bestehende Links und
 * Google-Rankings erhalten bleiben (englische Produktseiten lagen unter /en/product/).
 */
const paths = {
  home: { de: '/', en: '/en/' },
  products: { de: '/produkte/', en: '/en/produkte/' },
  business: { de: '/fuer-unternehmen/', en: '/en/fuer-unternehmen/' },
  about: { de: '/ueber-uns/', en: '/en/ueber-uns/' },
  imprint: { de: '/impressum/', en: '/en/impressum/' },
  privacy: { de: '/datenschutzerklaerung/', en: '/en/datenschutzerklaerung/' },
  terms: { de: '/agb/', en: '/en/agb/' },
} as const;

/** Link-Ziele je Seite und Sprache (inkl. Basis-Pfad). */
export const routes = Object.fromEntries(
  Object.entries(paths).map(([k, v]) => [k, { de: withBase(v.de), en: withBase(v.en) }]),
) as { [K in keyof typeof paths]: Record<Lang, string> };
export type RouteKey = keyof typeof routes;

export const productPath = (slug: string, lang: Lang) =>
  withBase(lang === 'de' ? `/produkt/${slug}/` : `/en/product/${slug}/`);

export const ui = {
  de: {
    'nav.home': 'Home',
    'nav.products': 'Produkte',
    'nav.business': 'Für Unternehmen',
    'nav.about': 'Über uns',
    'nav.shop': 'Shop',
    'nav.menu': 'Menü',
    'footer.contact': 'Kontakt Info',
    'footer.follow': 'Folgt uns',
    'footer.privacy': 'Datenschutzerklärung',
    'footer.terms': 'AGB',
    'footer.imprint': 'Impressum',
    'mail.to': 'An',
    'mail.subjectLabel': 'Betreff',
    'mail.subject': 'Anfrage über pnprotect.de',
    'mail.greeting': 'Hallo PNProtect-Team,',
    'mail.intro': 'ich habe eine Frage zu Ihren Kühlsystemen:',
    'mail.placeholder': '[Ihre Nachricht]',
    'mail.closing': 'Viele Grüße',
    'mail.name': '[Ihr Name]',
    'mail.cta': 'E-Mail schreiben',
    'mail.hint': 'Öffnet Ihr E-Mail-Programm mit diesem Entwurf. Oder schreiben Sie direkt an',
    'lang.switch': 'Change language to English',
    'more': 'Mehr erfahren',
    'inDevelopment': 'In Entwicklung',
    'video.play': 'Video ansehen',
    'video.close': 'Video schließen',
  },
  en: {
    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.business': 'For businesses',
    'nav.about': 'About us',
    'nav.shop': 'Shop',
    'nav.menu': 'Menu',
    'footer.contact': 'Contact Info',
    'footer.follow': 'Follow us',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms and Conditions',
    'footer.imprint': 'Legal Notice',
    'mail.to': 'To',
    'mail.subjectLabel': 'Subject',
    'mail.subject': 'Inquiry via pnprotect.de',
    'mail.greeting': 'Hello PNProtect team,',
    'mail.intro': 'I have a question about your cooling systems:',
    'mail.placeholder': '[Your message]',
    'mail.closing': 'Best regards',
    'mail.name': '[Your name]',
    'mail.cta': 'Write email',
    'mail.hint': 'Opens your email program with this draft. Or write directly to',
    'lang.switch': 'Sprache auf Deutsch ändern',
    'more': 'Learn more',
    'inDevelopment': 'In development',
    'video.play': 'Watch video',
    'video.close': 'Close video',
  },
} as const;

export function useTranslations(lang: Lang) {
  return (key: keyof (typeof ui)['de']) => ui[lang][key] ?? ui[defaultLang][key];
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = stripBase(url.pathname).split('/');
  return first === 'en' ? 'en' : 'de';
}

/** Liefert den Pfad derselben Seite in der jeweils anderen Sprache (inkl. Basis-Pfad). */
export function getAlternatePath(pathname: string, target: Lang): string {
  const p = stripBase(pathname);
  const path = withBase(p.endsWith('/') ? p : `${p}/`);
  for (const r of Object.values(routes)) {
    if (r.de === path || r.en === path) return r[target];
  }
  const de = path.match(/^\/produkt\/([^/]+)\/$/);
  const en = path.match(/^\/en\/product\/([^/]+)\/$/);
  const slug = de?.[1] ?? en?.[1];
  if (slug) return productPath(slug, target);
  return routes.home[target];
}
