import type { Lang } from '../i18n';

type Localized<T> = Record<Lang, T>;

export interface Product {
  slug: string;
  kind: 'rent' | 'buy';
  title: Localized<string>;
  /** Preisanzeige, z. B. „5,00 € / Tag“. */
  price: Localized<string>;
  /** Optional durchgestrichener Ursprungspreis. */
  oldPrice?: Localized<string>;
  sale?: boolean;
  short: Localized<string>;
  /** Hinweise direkt unter dem Button (Mindestmietdauer, Versand …). */
  notes?: Localized<string[]>;
  /** Auswahlmöglichkeiten, rein informativ. */
  options?: Localized<{ label: string; values: string[] }>;
  /** Dateinamen aus src/assets/images – das erste Bild ist das Hauptbild. */
  images: string[];
  /**
   * Ziel des „Jetzt mieten / kaufen“-Buttons.
   * Vorerst der bestehende WooCommerce-Shop. Sobald ein neues Checkout-System steht
   * (z. B. Stripe Payment Link oder Shopify), hier die neue URL eintragen.
   */
  checkoutUrl: Localized<string>;
}

export const products: Product[] = [
  {
    slug: 'kuehlsystem-lite-kniemanschette',
    kind: 'rent',
    title: { de: 'Kühlsystem Lite – mieten', en: 'Cooling system Lite – Rent' },
    price: { de: '5,00 € / Tag', en: '€5.00 / day' },
    oldPrice: { de: '7,00 €', en: '€7.00' },
    sale: true,
    short: {
      de: 'Echte, durchgehende Langzeitkühlung: Das aktive Kältegel sorgt über mehrere Stunden für eine effektive und gleichmäßige Kälteverteilung direkt am Gelenk. Das flexible Gel passt sich optimal der Körperform an, während der weiche Stoffbezug in Kombination mit den elastischen Bändern für sicheren Halt und eine gleichmäßige Kompression sorgt.',
      en: 'True continuous long-term cooling: The active cooling gel provides effective and uniform cold distribution directly at the joint over several hours. The flexible gel adapts optimally to the shape of the body, while the soft fabric cover combined with elastic straps ensures a secure fit and consistent compression.',
    },
    notes: {
      de: ['Mindestmietdauer: 14 Tage', '+ 15,- € Lieferung & Rückversand'],
      en: ['Minimum rental period: 14 days', '+ €15 delivery & return shipping'],
    },
    images: [
      'Kuehlsystem-Lite-miete-1-scaled.png',
      'Kuehlsystem-Lite.png',
      'Manschette_03.png',
      'Manschette_01.png',
      'Manschette_02.png',
      'Gel.png',
    ],
    checkoutUrl: {
      de: 'https://pnprotect.de/produkt/kuehlsystem-lite-kniemanschette/',
      en: 'https://pnprotect.de/en/product/kuehlsystem-lite-kniemanschette/',
    },
  },
  {
    slug: 'kuehlsystem-lite',
    kind: 'buy',
    title: { de: 'Kühlsystem Lite', en: 'Cooling system Lite' },
    price: { de: '449,00 € – 469,00 €', en: '€449.00 – €469.00' },
    short: {
      de: 'Echte, durchgehende Langzeitkühlung: Das aktive Kältegel sorgt über mehrere Stunden für eine effektive und gleichmäßige Kälteverteilung direkt am Gelenk. Das flexible Gel passt sich optimal der Körperform an, während der weiche Stoffbezug in Kombination mit den elastischen Bändern für sicheren Halt und eine gleichmäßige Kompression sorgt.',
      en: 'True continuous long-term cooling: The active cooling gel provides effective and uniform cold distribution directly at the joint over several hours. The flexible gel adapts optimally to the shape of the body, while the soft fabric cover combined with elastic straps ensures a secure fit and consistent compression.',
    },
    options: {
      de: { label: 'Manschette', values: ['Gelenkmanschette', 'Gelenkmanschette mit 30 cm Verlängerung'] },
      en: { label: 'Cooling Cuff', values: ['Joint cuff', 'Joint cuff with 30 cm extension'] },
    },
    images: ['Kuehlsystem-Lite.png', 'Manschette_03.png', 'Manschette_01.png', 'Manschette_02.png', 'Gel.png'],
    checkoutUrl: {
      de: 'https://pnprotect.de/produkt/kuehlsystem-lite/',
      en: 'https://pnprotect.de/en/product/kuehlsystem-lite/',
    },
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
