/**
 * Generates clean, elegant SVG placeholder data URIs for photo slots.
 * This ensures no real photos are baked into the template by default,
 * while still giving a beautiful, numbered preview (Photo 1, Photo 2, Photo 3).
 */
export function getNumberedPhotoPlaceholder(num: number, themePrimary = '#6e1f2f', themeAccent = '#b98a2e'): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
    <rect width="600" height="800" fill="#fdfbf9"/>
    <rect x="24" y="24" width="552" height="752" rx="16" fill="#ffffff" stroke="${themeAccent}" stroke-width="2" stroke-dasharray="6,4"/>
    <circle cx="300" cy="350" r="70" fill="#f6e1dd" opacity="0.7"/>
    <circle cx="300" cy="350" r="50" fill="#ffffff" stroke="${themeAccent}" stroke-width="2"/>
    <path d="M285 338h30v24h-30z" fill="none" stroke="${themePrimary}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="300" cy="350" r="6" fill="${themeAccent}"/>
    <circle cx="310" cy="344" r="2.5" fill="${themePrimary}"/>
    <text x="300" y="470" font-family="'Playfair Display', Georgia, serif" font-size="34" font-weight="700" fill="${themePrimary}" text-anchor="middle">Photo ${num}</text>
    <text x="300" y="505" font-family="Montserrat, sans-serif" font-size="14" font-weight="500" fill="#888888" text-anchor="middle">Click in builder to add your photo</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
