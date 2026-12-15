# PNProtect – Website (Astro)

Neuaufbau von [pnprotect.de](https://pnprotect.de) als statische Astro-Website, der die bisherige WordPress/Elementor-Seite ablöst.
Zweisprachig (Deutsch/Englisch), ohne Cookies, Tracking oder externe Schriftarten.

## Entwicklung

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # statischer Build nach ./dist
npm run preview    # Build lokal ansehen
```

Benötigt Node.js ≥ 22.

## Struktur

| Pfad | Inhalt |
| --- | --- |
| `src/views/` | Seiteninhalte (DE + EN Texte je Seite) |
| `src/pages/` | Routen – DE ohne Präfix, EN unter `/en/` (gleiche Slugs wie bisher in WordPress) |
| `src/components/` | Header, Footer, E-Mail-Baustein, Seitenkopf, Partner-Band, Icons, Bilder |
| `src/data/site.ts` | Kontaktdaten, Social Links, Ziel der „Shop“-Buttons |
| `src/data/products.ts` | Produkte (Preise, Texte, Bilder, **Checkout-Links**) |
| `src/content/legal/{de,en}/` | Impressum, Datenschutzerklärung, AGB als Markdown |
| `src/i18n/index.ts` | Navigation/UI-Texte und Zuordnung der Seiten zwischen den Sprachen |
| `src/assets/images/` | Originalbilder – werden beim Build automatisch zu WebP optimiert |
| `public/media/` | Anleitungsvideo |

## Wichtige Hinweise

- **Shop:** Es gibt keinen Warenkorb mehr. Die Buttons „Jetzt mieten/kaufen“ verlinken auf `checkoutUrl` in
  `src/data/products.ts` – aktuell der bestehende WooCommerce-Shop. Sobald ein neues Checkout-System feststeht
  (z. B. Stripe Payment Links, Shopify Buy Button), dort die URLs austauschen.
- **Kontakt:** statt eines Formulars zeigt `src/components/ContactMail.astro` eine vorgeschriebene E-Mail an
  info@pnprotect.com (Betreff und Text je nach Seite); der Button öffnet sie im E-Mail-Programm.
- **Datenschutzerklärung:** wurde 1:1 übernommen und beschreibt noch WordPress/WooCommerce-Dienste. Vor dem
  Livegang an das neue Hosting und die tatsächlich genutzten Dienste anpassen lassen.
