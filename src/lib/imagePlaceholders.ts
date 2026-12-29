export interface PlaceholderOptions {
  brand: string;
  productName: string;
  category: string;
  angleLabel: string;
  variant?: 'front' | 'side' | 'detail' | 'rear' | 'accessories';
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function wrapTitle(text: string, maxChars = 28): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 2);
}

function getSchematicMarkup(variant: NonNullable<PlaceholderOptions['variant']>): string {
  switch (variant) {
    case 'side':
      return `
        <g transform="translate(260, 128)" fill="none" stroke="#111111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.22">
          <rect x="0" y="130" width="280" height="28" rx="6" />
          <path d="M220 130 V48 Q220 20 192 20 H56 Q28 20 28 48 V78" />
          <path d="M72 78 H165 V130" />
          <circle cx="232" cy="70" r="18" />
          <circle cx="232" cy="70" r="5" fill="#E9B63F" stroke="none" />
          <line x1="42" y1="78" x2="42" y2="118" />
          <line x1="34" y1="120" x2="52" y2="120" stroke="#E9B63F" stroke-width="4" />
        </g>`;
    case 'detail':
      return `
        <g transform="translate(295, 130)" fill="none" stroke="#111111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.22">
          <rect x="10" y="15" width="190" height="125" rx="14" />
          <rect x="34" y="38" width="90" height="44" rx="6" stroke="#E9B63F" stroke-width="3" />
          <circle cx="158" cy="58" r="20" />
          <line x1="158" y1="42" x2="158" y2="58" />
          <circle cx="52" cy="110" r="8" />
          <circle cx="88" cy="110" r="8" />
          <circle cx="124" cy="110" r="8" />
          <line x1="150" y1="110" x2="176" y2="110" />
        </g>`;
    case 'rear':
      return `
        <g transform="translate(275, 128)" fill="none" stroke="#111111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.22">
          <rect x="20" y="128" width="210" height="28" rx="6" />
          <rect x="44" y="28" width="162" height="100" rx="10" />
          <circle cx="206" cy="78" r="24" />
          <circle cx="206" cy="78" r="7" fill="#E9B63F" stroke="none" />
          <line x1="78" y1="54" x2="160" y2="54" />
          <line x1="78" y1="74" x2="160" y2="74" />
          <line x1="78" y1="94" x2="140" y2="94" />
        </g>`;
    case 'accessories':
      return `
        <g transform="translate(290, 128)" fill="none" stroke="#111111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.24">
          <circle cx="56" cy="78" r="34" />
          <circle cx="56" cy="78" r="10" fill="#E9B63F" stroke="none" />
          <rect x="112" y="42" width="76" height="72" rx="10" />
          <line x1="130" y1="62" x2="170" y2="62" />
          <line x1="130" y1="80" x2="170" y2="80" />
          <line x1="130" y1="98" x2="156" y2="98" />
          <path d="M210 34 L210 120" stroke="#E9B63F" stroke-width="4" />
        </g>`;
    case 'front':
    default:
      return `
        <g transform="translate(260, 126)" fill="none" stroke="#111111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.24">
          <rect x="14" y="132" width="252" height="26" rx="5" />
          <path d="M56 132 V52 Q56 26 84 26 H204 Q232 26 232 52 V132" />
          <path d="M188 132 V78 H110 V132" />
          <circle cx="206" cy="72" r="16" stroke="#E9B63F" stroke-width="3" />
          <line x1="82" y1="78" x2="82" y2="118" />
          <path d="M70 120 H94" stroke="#E9B63F" stroke-width="4" />
        </g>`;
  }
}

/**
 * Generates a deterministic, clearly labeled inline SVG placeholder data URI
 * so every product record carries at least two distinct image URLs ready for
 * one-line replacement with verified model photographs.
 */
export function createAnglePlaceholderSvg({
  brand,
  productName,
  category,
  angleLabel,
  variant = 'front',
}: PlaceholderOptions): string {
  const safeBrand = escapeXml(brand.toUpperCase());
  const safeCategory = escapeXml(category);
  const safeAngle = escapeXml(angleLabel);
  const titleLines = wrapTitle(productName, 30).map(escapeXml);
  const bg = variant === 'detail' || variant === 'rear' ? '#F3F2EE' : '#F8F8F8';
  const accentStripeY = variant === 'side' ? 584 : 0;

  const titleMarkup = titleLines
    .map(
      (line, index) =>
        `<text x="400" y="${386 + index * 34}" text-anchor="middle" font-family="Georgia, serif" font-size="27" font-weight="700" fill="#111111">${line}</text>`
    )
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" role="img" aria-label="${safeBrand} ${titleLines.join(' ')} - ${safeAngle}">
  <rect width="800" height="600" fill="${bg}" />
  <rect x="24" y="24" width="752" height="552" rx="12" fill="none" stroke="#DFDCD3" stroke-width="2" />
  <rect x="0" y="${accentStripeY}" width="800" height="16" fill="#E9B63F" />
  <g font-family="Arial, Helvetica, sans-serif">
    <text x="400" y="76" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="2.4" fill="#666666">${safeBrand} · ${safeCategory.toUpperCase()}</text>
    <rect x="305" y="92" width="190" height="28" rx="4" fill="#111111" />
    <text x="400" y="111" text-anchor="middle" font-size="12" font-weight="700" letter-spacing="1.2" fill="#E9B63F">${safeAngle.toUpperCase()}</text>
  </g>
  ${getSchematicMarkup(variant)}
  ${titleMarkup}
  <g font-family="Arial, Helvetica, sans-serif">
    <line x1="250" y1="478" x2="550" y2="478" stroke="#E9B63F" stroke-width="2" />
    <text x="400" y="508" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1.6" fill="#444444">GOPAL SEWING MACHINES · SINCE 1989</text>
    <text x="400" y="534" text-anchor="middle" font-size="12" fill="#777777">Placeholder image — replace with verified model photograph</text>
  </g>
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
