/**
 * Generates a valid, downloadable client-side PDF Capability Statement
 * for Shaldo Healthcare without requiring a backend server.
 */
export function downloadCapabilityStatementPdf(): void {
  const lines = [
    'SHALDO LTD - HEALTHCARE DIVISION',
    'Tagline: Access Health Equity',
    'BRN: C24215048 | Republic of Mauritius',
    'Offices: Highlands, Mauritius & Pinewood Garden, Wooton',
    'Email: operations@shaldoltd.com | Tel: +230 5848 6884 / +230 5821 6488',
    '----------------------------------------------------------------',
    'CAPABILITY STATEMENT (PLACEHOLDER DOCUMENT)',
    '',
    '1. MISSION & REGIONAL VISION',
    'Mission: Deliver quality, affordable medical products and dependable',
    'supply chain solutions.',
    'Vision: To be a leading, trusted healthcare distribution partner in',
    'the Indian Ocean region.',
    '',
    '2. CORE HEALTHCARE SERVICES',
    '- Tender & B2B Supply Management',
    '- Temperature-Controlled Logistics & Supply Chain',
    '- International Manufacturer Sourcing & Procurement',
    '- Sector Supply: Public Hospitals, Private Clinics & Providers',
    '- Dedicated Institutional Customer Support',
    '',
    '3. PRODUCT PORTFOLIO',
    '- Medical Consumables: Syringes, gloves, dressings, catheters, masks',
    '- Hospital Equipment: Exam tables, suction units, nebulizers, autoclaves',
    '- Laboratory Items: Test kits, reagents, centrifuges, tubes, pipettes',
    '',
    '4. QUALITY & COMPLIANCE STANDARDS',
    'Sourced exclusively from vetted international manufacturers holding',
    'ISO 13485, CE, and WHO-GMP certifications with standardized storage',
    'and cold-chain handling.',
  ];

  const escapePdfText = (text: string) =>
    text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

  const streamContent = [
    'BT',
    '/F1 11 Tf',
    '54 750 Td',
    '15 TL',
    ...lines.map((line) => `(${escapePdfText(line)}) Tj T*`),
    'ET',
  ].join('\n');

  const objects: string[] = [];
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  objects.push(
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n'
  );
  objects.push(
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`
  );
  objects.push(
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'
  );

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Shaldo-Healthcare-Capability-Statement.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
