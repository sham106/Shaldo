# Shaldo Ltd — Mauritius Healthcare Supply & Corporate Advisory

Production React + TypeScript web application for **Shaldo Ltd** (BRN: `C24215048`, Republic of Mauritius), uniting its two business lines under one brand:

1. **Shaldo Healthcare** (*Access Health Equity*) — B2B medical consumables, hospital equipment, and laboratory supply across Mauritius and the Indian Ocean region.
2. **Shaldo Corporate & Immigration Services** — Company incorporation, statutory compliance, MRA accounting, NLTA vehicle transfers, and EDB / Immigration permit facilitation.

## Tech Stack

- **Framework**: React + Vite + TypeScript
- **Styling**: Tailwind CSS v4 (`@theme` tokens in `src/index.css` & `tailwind.config.ts`)
- **Routing**: React Router v6 with `React.lazy` route-level code splitting
- **Animation**: Framer Motion (`MotionConfig reducedMotion="user"`)
- **State**: Zustand (persisted RFQ basket, Permit Pathfinder wizard state, and active division header accent)
- **Forms & Validation**: React Hook Form + Zod (`submitForm()` service stub in `src/lib/forms.ts`)
- **Internationalization**: `react-i18next` (English & French, persisted to `localStorage`)
- **SEO**: `react-helmet-async` per-route metadata, Open Graph tags, `LocalBusiness` & `FAQPage` JSON-LD, `public/sitemap.xml`, `public/robots.txt`

## Project Structure

```text
public/
  assets/aistudio/          # Attached navy and white Shaldo logo PNGs
  robots.txt
  sitemap.xml
src/
  assets/logo/              # Navy and white Shaldo logo PNGs
  components/
    corporate/              # CompanySetupExplorer, PermitPathfinder, ProcessTimeline, ConsultationForm
    healthcare/             # CertificationStrip, ColdChainStory, HealthcareSubNav, ProductCatalogue, RfqDrawer, TenderEnquiryForm
    home/                   # SplitHero, IntentSwitcher, ValuesSection, TrustStrip
    layout/                 # Header, Footer, LanguageToggle, SiteLayout, WhatsAppButton
    ui/                     # ArcDivider, ErrorBoundary, LoadingScreen, SeoHead
  data/                     # Typed bilingual client-editable content (site, home, products, permits, companyTypes, services, faq)
  hooks/                    # useSectionTheme, useWhatsAppLink
  i18n/                     # en.ts, fr.ts, index.ts
  lib/                      # forms.ts (submitForm stub), permitLogic.ts, permitLogic.test.ts, capabilityStatement.ts
  pages/                    # Lazy-loaded route pages + NotFoundPage
  store/                    # useRfqStore, usePathfinderStore, useSectionStore
```

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node 22)
- npm

### Install & Run Locally

```bash
npm install
npm run dev
```

The development server runs on `http://localhost:3000`.

### Typecheck, Tests & Production Build

```bash
# TypeScript check
npm run lint

# Permit Pathfinder pure logic unit tests
npx tsx --test src/lib/permitLogic.test.ts

# Production build (outputs to dist/)
npm run build
```

## Editing Content & Future Backend Wiring

- **Business & Contact Data**: Update `src/data/site.ts` (email, phones, BRN, Highlands & Wooton addresses, office hours).
- **Copy, Products, Permits & FAQs**: Edit the typed bilingual objects inside `src/data/*.ts` (`home.ts`, `products.ts`, `permits.ts`, `companyTypes.ts`, `services.ts`, `faq.ts`).
- **Form API Integration**: Replace the `submitForm()` stub in `src/lib/forms.ts` with a `fetch()` POST request to your backend endpoint; the current stub validates client-side and generates prefilled `mailto:` and WhatsApp links.
