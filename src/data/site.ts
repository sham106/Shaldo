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
  phones: [
    { display: '+230 5848 6884', raw: '23058486884', primary: true },
    { display: '+230 5821 6488', raw: '23058216488', primary: false },
  ],
  whatsappNumber: '23058486884',
  addresses: [
    { label: 'Highlands Office', street: 'Highlands', country: 'Mauritius' },
    { label: 'Wooton Office', street: 'Pinewood Garden, Wooton', country: 'Mauritius' },
  ],
  hours: {
    weekdays: 'Mon–Fri: 8:30 AM – 4:30 PM',
    saturday: 'Sat: 9:00 AM – 12:00 PM',
    weekdaysFr: 'Lun–Ven : 8h30 – 16h30',
    saturdayFr: 'Sam : 9h00 – 12h00',
  },
  logos: {
    navy: '/assets/aistudio/shaldo-logo-navy_e2e4ad5f.png',
    white: '/assets/aistudio/shaldo-logo-white_fa4be113.png',
  },
  healthcareTagline: 'Access Health Equity',
} as const;

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { key: 'healthcare', path: '/healthcare', division: 'healthcare' },
  { key: 'corporate', path: '/corporate', division: 'corporate' },
  { key: 'immigration', path: '/immigration', division: 'corporate' },
  { key: 'about', path: '/about', division: 'neutral' },
  { key: 'insights', path: '/insights', division: 'neutral' },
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
    { key: 'insightsFaq', path: '/insights' },
    { key: 'contactOffice', path: '/contact' },
  ],
  company: [
    { key: 'aboutShaldo', path: '/about' },
    { key: 'insightsFaq', path: '/insights' },
    { key: 'contactOffice', path: '/contact' },
  ],
} as const;
