export type DivisionTheme = 'neutral' | 'healthcare' | 'corporate';

export interface NavLinkItem {
  key: string;
  path: string;
  division: DivisionTheme;
}

export const SITE_CONFIG = {
  companyName: 'Shaldo Ltd',
  brn: 'C24215048',
  jurisdiction: 'Republic of Mauritius',
  email: 'operations@shaldoltd.com',
  /**
   * Contact details come from two documents:
   * - Corporate & Immigration flyer: +230 5848 6884 (Phone / WhatsApp), Highlands, Mauritius
   * - Company Profile (healthcare): +230 5821 6488, Pinewood Garden, Wooton
   * The documents do not say these are two offices; they are shown per division.
   */
  phones: [
    { division: 'corporate', display: '+230 5848 6884', raw: '23058486884', whatsapp: true },
    { division: 'healthcare', display: '+230 5821 6488', raw: '23058216488', whatsapp: false },
  ],
  whatsappNumber: '23058486884',
  addresses: [
    { division: 'corporate', street: 'Highlands', country: 'Mauritius' },
    { division: 'healthcare', street: 'Pinewood Garden, Wooton', country: 'Mauritius' },
  ],
  hours: {
    weekdays: 'Mon–Fri: 8:30 AM – 4:30 PM',
    saturday: 'Sat: 9:00 AM – 12:00 PM',
    weekdaysFr: 'Lun–Ven : 8h30 – 16h30',
    saturdayFr: 'Sam : 9h00 – 12h00',
  },
  logos: {
    navy: '/assets/logo/shaldo-logo-navy.png',
    white: '/assets/logo/shaldo-logo-white.png',
  },
  healthcareTagline: 'Access Health Equity',
} as const;

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { key: 'healthcare', path: '/healthcare', division: 'healthcare' },
  { key: 'corporate', path: '/corporate', division: 'corporate' },
  { key: 'immigration', path: '/immigration', division: 'corporate' },
  { key: 'about', path: '/about', division: 'neutral' },
  { key: 'contact', path: '/contact', division: 'neutral' },
];

export const FOOTER_LINKS = {
  healthcare: [
    { key: 'healthcareOverview', path: '/healthcare' },
    { key: 'productCatalogue', path: '/healthcare/products' },
    { key: 'qualityCompliance', path: '/healthcare/quality' },
    { key: 'tendersProcurement', path: '/healthcare/tenders' },
  ],
  corporate: [
    { key: 'corporateServices', path: '/corporate' },
    { key: 'permitPathfinder', path: '/immigration' },
    { key: 'contactOffice', path: '/contact' },
  ],
  company: [
    { key: 'aboutShaldo', path: '/about' },
    { key: 'contactOffice', path: '/contact' },
  ],
} as const;
