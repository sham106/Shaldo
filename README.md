# Shaldo Ltd website

React + TypeScript website for **Shaldo Ltd** (BRN `C24215048`, Mauritius), with two divisions under one brand:

1. **Shaldo Healthcare** (*Access Health Equity*): medical consumables, hospital equipment and laboratory items.
2. **Corporate & Immigration Services**: business registration, statutory compliance and expatriate permit facilitation.

## Content rule

All website content comes from two documents: the **Company Profile** and the **Corporate & Immigration Services flyer**. Wording is kept as in the documents; French is a translation of the same text. Do not add facts (products, specifications, timelines, fees, eligibility rules, certifications) that are not in those documents. Edit content in `src/data/*.ts`.

## Stack

Vite, React 19, TypeScript, Tailwind CSS 4, React Router, Framer Motion, Zustand (quote basket), React Hook Form + Zod, react-i18next (EN/FR), react-helmet-async. Fonts are self-hosted via Fontsource.

## Structure

```text
public/assets/logo/     Navy and white logo (PNG)
src/components/         corporate/, healthcare/, home/, layout/, ui/
src/data/               site, home, healthcare, corporate, products (client-editable content)
src/i18n/               en.ts, fr.ts
src/lib/forms.ts        submitForm() stub: replace with a real API when available
src/pages/              route pages
```

## Run

```bash
bun install      # or: npm install
bun run dev      # http://localhost:3000
bun run build
bun run typecheck
```

## To confirm with the client

- Phone and address: the flyer lists **+230 5848 6884 / Highlands** (Phone/WhatsApp); the profile lists **+230 5821 6488 / Pinewood Garden, Wooton**. The site shows each under its division. WhatsApp uses +230 5848 6884.
- Opening hours appear only in the profile and are shown site-wide.
- `public/sitemap.xml` and `robots.txt` assume the domain `shaldoltd.com`.
- Forms currently open a prefilled email or WhatsApp message; connect `submitForm()` to a backend when ready.
