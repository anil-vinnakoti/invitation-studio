import { BackgroundStyle, CoverStyle, InvitationData, RevealEffect, SymbolType, ThemeColors, WeddingEvent } from '@/types/invitation';
import { getNumberedPhotoPlaceholder } from '@/lib/placeholders';

function escapeHtml(str: string): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function getSymbolSvg(symbolType: SymbolType, monogramText = 'K & K'): string {
  // All symbols normalized to viewBox 0 0 60 70 for consistent medallion and book cover rendering
  switch (symbolType) {
    case 'cross':
      return `<symbol id="x" viewBox="0 0 60 70">
        <path d="M26 6h8v16h16v8H34v34h-8V30H10v-8h16z" fill="url(#gg)" stroke="#8a6420" stroke-width="1"/>
      </symbol>`;

    case 'celtic-cross':
      return `<symbol id="x" viewBox="0 0 60 70">
        <circle cx="30" cy="27" r="14" fill="none" stroke="url(#gg)" stroke-width="2.2"/>
        <circle cx="30" cy="27" r="11" fill="none" stroke="url(#gg)" stroke-width="0.75" stroke-dasharray="2,2"/>
        <path d="M27 8h6v13h13v6H33v31h-6V27H14v-6h13z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.75"/>
        <circle cx="30" cy="27" r="2.5" fill="#ffffff" opacity="0.9"/>
      </symbol>`;

    case 'st-thomas-cross':
      return `<symbol id="x" viewBox="0 0 60 70">
        <!-- Descending Dove at Pinnacle -->
        <path d="M30 6l-3 4 2 1v4h2v-4l2-1z" fill="url(#gg)"/>
        <path d="M25 10c2-2 5-2 5 0s3 2 5 0" stroke="url(#gg)" stroke-width="1.2" fill="none"/>
        <!-- Trefoil-tipped Cross -->
        <path d="M28 14h4v15h15v4H32v18h-4V33H13v-4h15z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.5"/>
        <circle cx="30" cy="14" r="2.5" fill="url(#gg)"/>
        <circle cx="47" cy="31" r="2.5" fill="url(#gg)"/>
        <circle cx="13" cy="31" r="2.5" fill="url(#gg)"/>
        <!-- Three-tiered Lotus Blossom Base -->
        <path d="M18 51c4-5 8-7 12-7s8 2 12 7c-4 2-8 3-12 3s-8-1-12-3z" fill="url(#gg)"/>
        <path d="M14 55c5-4 10-5 16-5s11 1 16 5c-5 3-10 4-16 4s-11-1-16-4z" fill="url(#gg)" opacity="0.85"/>
        <rect x="22" y="58" width="16" height="3" rx="1.5" fill="url(#gg)"/>
      </symbol>`;

    case 'jerusalem-cross':
      return `<symbol id="x" viewBox="0 0 60 70">
        <!-- Main Potent Cross -->
        <path d="M27 12h6v38h-6zM11 28h38v6H11z" fill="url(#gg)"/>
        <!-- 4 Crossbars (Potents) -->
        <rect x="23" y="12" width="14" height="4" rx="1" fill="url(#gg)"/>
        <rect x="23" y="46" width="14" height="4" rx="1" fill="url(#gg)"/>
        <rect x="11" y="24" width="4" height="14" rx="1" fill="url(#gg)"/>
        <rect x="45" y="24" width="4" height="14" rx="1" fill="url(#gg)"/>
        <!-- 4 Smaller Greek Crosses in Corners -->
        <path d="M17 17h2v6h-2zM15 19h6v2h-6z" fill="url(#gg)"/>
        <path d="M41 17h2v6h-2zM39 19h6v2h-6z" fill="url(#gg)"/>
        <path d="M17 39h2v6h-2zM15 41h6v2h-6z" fill="url(#gg)"/>
        <path d="M41 39h2v6h-2zM39 41h6v2h-6z" fill="url(#gg)"/>
      </symbol>`;

    case 'chi-rho':
      return `<symbol id="x" viewBox="0 0 60 70">
        <circle cx="30" cy="35" r="27" fill="none" stroke="url(#gg)" stroke-width="1.8"/>
        <path d="M28 12h4v44h-4z" fill="url(#gg)"/>
        <path d="M31 12h8c4.5 0 8 3.5 8 8s-3.5 8-8 8h-8v-3h8c3 0 5-2 5-5s-2-5-5-5h-8z" fill="url(#gg)"/>
        <line x1="16" y1="21" x2="44" y2="49" stroke="url(#gg)" stroke-width="3" stroke-linecap="round"/>
        <line x1="44" y1="21" x2="16" y2="49" stroke="url(#gg)" stroke-width="3" stroke-linecap="round"/>
        <text x="14" y="38" font-family="'Times New Roman', serif" font-size="9" font-weight="bold" fill="url(#gg)" text-anchor="middle">Α</text>
        <text x="46" y="38" font-family="'Times New Roman', serif" font-size="9" font-weight="bold" fill="url(#gg)" text-anchor="middle">Ω</text>
      </symbol>`;

    case 'cross-rings':
      return `<symbol id="x" viewBox="0 0 60 70">
        <path d="M27 8h6v18h16v6H33v28h-6V32H11v-6h16z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.75"/>
        <circle cx="23" cy="46" r="11" fill="none" stroke="url(#gg)" stroke-width="3"/>
        <circle cx="37" cy="46" r="11" fill="none" stroke="url(#gg)" stroke-width="3"/>
        <path d="M30 38l2 3 3 1-3 1-2 3-2-3-3-1 3-1z" fill="url(#gg)"/>
      </symbol>`;

    case 'cross-wreath':
      return `<symbol id="x" viewBox="0 0 60 70">
        <path d="M27 12h6v14h13v6H33v24h-6V32H14v-6h13z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.5"/>
        <path d="M30 58C17 55 12 42 14 27c1-6 4-11 9-14" fill="none" stroke="url(#gg)" stroke-width="2" stroke-linecap="round"/>
        <path d="M30 58C43 55 48 42 46 27c-1-6-4-11-9-14" fill="none" stroke="url(#gg)" stroke-width="2" stroke-linecap="round"/>
        <circle cx="15" cy="45" r="2.5" fill="url(#gg)"/>
        <circle cx="13" cy="35" r="2.5" fill="url(#gg)"/>
        <circle cx="16" cy="25" r="2.5" fill="url(#gg)"/>
        <circle cx="21" cy="17" r="2.5" fill="url(#gg)"/>
        <circle cx="45" cy="45" r="2.5" fill="url(#gg)"/>
        <circle cx="47" cy="35" r="2.5" fill="url(#gg)"/>
        <circle cx="44" cy="25" r="2.5" fill="url(#gg)"/>
        <circle cx="39" cy="17" r="2.5" fill="url(#gg)"/>
        <path d="M27 57c2 2 4 2 6 0-1 3-3 4-3 6 0-2-2-3-3-6z" fill="url(#gg)"/>
      </symbol>`;

    case 'cross-crown':
      return `<symbol id="x" viewBox="0 0 60 70">
        <path d="M30 18v-8M30 52v8M13 35H5M55 35h-8M17 22l-6-6M43 22l6-6M17 48l-6 6M43 48l6 6" stroke="url(#gg)" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
        <path d="M27 14h6v15h14v6H33v24h-6V35H13v-6h14z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.75"/>
        <path d="M19 14l3.5-7 7.5 4 7.5-4 3.5 7-3 2-8-1-8 1z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.75"/>
        <circle cx="19" cy="7" r="1.5" fill="#ffffff"/>
        <circle cx="30" cy="11" r="1.5" fill="#ffffff"/>
        <circle cx="41" cy="7" r="1.5" fill="#ffffff"/>
      </symbol>`;

    case 'trinity-knot':
      return `<symbol id="x" viewBox="0 0 60 70">
        <circle cx="30" cy="36" r="14" fill="none" stroke="url(#gg)" stroke-width="2.2"/>
        <path d="M30 13c5 11 15 15 19 26-9 0-19-6-19-26z" fill="url(#gg)" opacity="0.85"/>
        <path d="M11 39c11-5 21 0 26 10-6 7-16 6-26-10z" fill="url(#gg)" opacity="0.85"/>
        <path d="M49 39c-11-5-21 0-26 10 6 7 16 6 26-10z" fill="url(#gg)" opacity="0.85"/>
        <circle cx="30" cy="36" r="3" fill="#ffffff" opacity="0.95"/>
      </symbol>`;

    case 'open-bible':
      return `<symbol id="x" viewBox="0 0 60 70">
        <path d="M30 6v6M22 8l3 5M38 8l-3 5M15 14l5 3M45 14l-5 3" stroke="url(#gg)" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M28 10h4v16h-4zM22 15h16v4H22z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.5"/>
        <path d="M30 38c-8-4-17-3-22 1v17c6-4 14-4 22-1z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.75"/>
        <path d="M30 38c8-4 17-3 22 1v17c-6-4-14-4-22-1z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.75"/>
        <line x1="12" y1="44" x2="26" y2="42" stroke="#8a2a3d" stroke-width="1"/>
        <line x1="12" y1="48" x2="26" y2="46" stroke="#8a2a3d" stroke-width="1"/>
        <line x1="34" y1="42" x2="48" y2="44" stroke="#8a2a3d" stroke-width="1"/>
        <line x1="34" y1="46" x2="48" y2="48" stroke="#8a2a3d" stroke-width="1"/>
        <path d="M29 38v21l2-2 2 2V38z" fill="#8a2a3d"/>
      </symbol>`;

    case 'anchor-cross':
      return `<symbol id="x" viewBox="0 0 60 70">
        <circle cx="30" cy="13" r="5" fill="none" stroke="url(#gg)" stroke-width="2.5"/>
        <circle cx="30" cy="13" r="2.5" fill="#ffffff" opacity="0.8"/>
        <rect x="18" y="21" width="24" height="4" rx="2" fill="url(#gg)"/>
        <rect x="28" y="16" width="4" height="34" rx="1.5" fill="url(#gg)"/>
        <path d="M12 36c2 14 10 20 18 20s16-6 18-20" fill="none" stroke="url(#gg)" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M8 36l5-1 1 5z" fill="url(#gg)"/>
        <path d="M52 36l-5-1-1 5z" fill="url(#gg)"/>
      </symbol>`;

    case 'trefoil-cross':
      return `<symbol id="x" viewBox="0 0 60 70">
        <path d="M28 14h4v36h-4zM14 28h32v4H14z" fill="url(#gg)"/>
        <circle cx="30" cy="10" r="3" fill="url(#gg)"/>
        <circle cx="26" cy="13" r="2.5" fill="url(#gg)"/>
        <circle cx="34" cy="13" r="2.5" fill="url(#gg)"/>
        <circle cx="10" cy="30" r="3" fill="url(#gg)"/>
        <circle cx="13" cy="26" r="2.5" fill="url(#gg)"/>
        <circle cx="13" cy="34" r="2.5" fill="url(#gg)"/>
        <circle cx="50" cy="30" r="3" fill="url(#gg)"/>
        <circle cx="47" cy="26" r="2.5" fill="url(#gg)"/>
        <circle cx="47" cy="34" r="2.5" fill="url(#gg)"/>
        <circle cx="30" cy="54" r="3" fill="url(#gg)"/>
        <circle cx="26" cy="51" r="2.5" fill="url(#gg)"/>
        <circle cx="34" cy="51" r="2.5" fill="url(#gg)"/>
        <circle cx="30" cy="30" r="3.5" fill="#ffffff" stroke="url(#gg)" stroke-width="1"/>
      </symbol>`;

    case 'sacred-heart':
      return `<symbol id="x" viewBox="0 0 60 70">
        <path d="M30 4v5M18 10l3 4M42 10l-3 4M10 20l5 2M50 20l-5 2" stroke="url(#gg)" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M29 6h2v6h-2zM26 8h8v2h-8z" fill="url(#gg)"/>
        <path d="M26 20c0-5 4-8 4-11 2 4 4 6 4 11s-4 4-8 0z" fill="url(#gg)"/>
        <path d="M30 56C20 48 12 39 12 29a9 9 0 0116-4 9 9 0 0116 4c0 10-8 19-14 27z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.75"/>
        <path d="M14 33c10 4 22 4 32 0" fill="none" stroke="#8a2a3d" stroke-width="1.8"/>
        <path d="M20 31l2 4M30 33l2 4M40 31l2 4" stroke="#8a2a3d" stroke-width="1.5"/>
      </symbol>`;

    case 'wedding-bells-cross':
      return `<symbol id="x" viewBox="0 0 60 70">
        <path d="M28 8h4v12h-4zM23 12h14v3H23z" fill="url(#gg)"/>
        <circle cx="30" cy="22" r="2.5" fill="url(#gg)"/>
        <path d="M28 22c-4-2-7 0-6 3 2 1 5 0 6-3zM32 22c4-2 7 0 6 3-2 1-5 0-6-3z" fill="url(#gg)"/>
        <path d="M28 24l-3 7M32 24l3 7" stroke="url(#gg)" stroke-width="1.2"/>
        <path d="M22 25c-4 0-7 5-8 12h16c-1-7-4-12-8-12z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.5"/>
        <circle cx="22" cy="38" r="2" fill="url(#gg)"/>
        <path d="M38 27c-4 0-7 5-8 12h16c-1-7-4-12-8-12z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.5"/>
        <circle cx="38" cy="40" r="2" fill="url(#gg)"/>
      </symbol>`;

    case 'dove':
      return `<symbol id="x" viewBox="0 0 60 70">
        <path d="M46 16c-3 1-7 4-10 6-4-6-10-8-16-6 4 3 6 7 6 11-4-1-8 0-11 3 3 0 7 0 9 2-5 3-7 8-6 13 4-2 7-6 8-10 1 5 4 9 9 10-2-3-3-7-2-10 5 1 9 4 11 8 0-4-2-8-5-11 6-2 11-6 13-11-2 1-4 1-6 1 3-3 4-7 4-10-2 1-5 2-7 2 2-2 3-5 2-8z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.75"/>
        <path d="M12 28c-2 2-4 3-7 2 2 3 5 3 7 1" stroke="url(#gg)" stroke-width="1.5" fill="none"/>
      </symbol>`;

    case 'monogram': {
      const text = escapeHtml(monogramText || 'M');
      return `<symbol id="x" viewBox="0 0 60 70">
        <circle cx="30" cy="35" r="28" fill="none" stroke="url(#gg)" stroke-width="2"/>
        <circle cx="30" cy="35" r="25" fill="none" stroke="url(#gg)" stroke-width="0.8" stroke-dasharray="3,2"/>
        <text x="30" y="42" text-anchor="middle" font-family="'Playfair Display', Georgia, serif" font-size="15" font-weight="700" fill="url(#gg)" letter-spacing="1">${text}</text>
      </symbol>`;
    }

    case 'rings':
      return `<symbol id="x" viewBox="0 0 60 70">
        <circle cx="23" cy="38" r="15" fill="none" stroke="url(#gg)" stroke-width="3.5"/>
        <circle cx="37" cy="38" r="15" fill="none" stroke="url(#gg)" stroke-width="3.5"/>
        <path d="M30 18l3 5 5 2-5 2-3 5-3-5-5-2 5-2z" fill="url(#gg)"/>
        <circle cx="30" cy="25" r="3" fill="#ffffff" opacity="0.8"/>
      </symbol>`;

    case 'infinity-heart':
      return `<symbol id="x" viewBox="0 0 60 70">
        <path d="M30 52C22 44 14 36 14 27a9 9 0 0116-4 9 9 0 0116 4c0 9-8 17-16 25z" fill="none" stroke="url(#gg)" stroke-width="3"/>
        <path d="M20 35c-5-5-5-12 0-16s12 0 16 6c4-6 11-10 16-6s5 11 0 16-16 14-22 17" fill="none" stroke="url(#gg)" stroke-width="1.5" stroke-dasharray="2,2"/>
      </symbol>`;

    case 'royal-crest':
      return `<symbol id="x" viewBox="0 0 60 70">
        <path d="M30 10l5 9 10-3-4 10 10 3-8 7 3 10-9-5-7 8-7-8-9 5 3-10-8-7 10-3-4-10 10 3z" fill="url(#gg)" stroke="#8a6420" stroke-width="1"/>
        <circle cx="30" cy="35" r="7" fill="none" stroke="#ffffff" stroke-width="1.5"/>
        <path d="M16 52c7 6 21 6 28 0" stroke="url(#gg)" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </symbol>`;

    case 'ganesha':
      return `<symbol id="x" viewBox="0 0 60 70">
        <!-- Mukut / Crown -->
        <path d="M22 16l8-10 8 10-3 3-5-2-5 2z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.75"/>
        <circle cx="30" cy="9" r="2" fill="#ffffff"/>
        <!-- Tilak -->
        <path d="M28 20h4v6h-4z" fill="url(#gg)"/>
        <circle cx="30" cy="29" r="1.5" fill="#8a2a3d"/>
        <!-- Ears & Face -->
        <path d="M16 24c-6 4-6 12 0 16 3-2 5-6 5-10s-2-5-5-6z" fill="url(#gg)"/>
        <path d="M44 24c6 4 6 12 0 16-3-2-5-6-5-10s2-5 5-6z" fill="url(#gg)"/>
        <!-- Trunk -->
        <path d="M26 26c3 6 2 14 5 18 3 4 8 4 9 1s-1-5-4-5-3 1-4-1c-2-3-2-8-2-13h-4z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.75"/>
        <!-- Modak -->
        <circle cx="41" cy="41" r="3" fill="url(#gg)"/>
      </symbol>`;

    case 'om':
      return `<symbol id="x" viewBox="0 0 60 70">
        <circle cx="30" cy="35" r="27" fill="none" stroke="url(#gg)" stroke-width="1.5"/>
        <circle cx="30" cy="35" r="24" fill="none" stroke="url(#gg)" stroke-width="0.6" stroke-dasharray="3,2"/>
        <text x="30" y="47" text-anchor="middle" font-family="'Devanagari MT', 'Nirmala UI', sans-serif" font-size="34" font-weight="bold" fill="url(#gg)">ॐ</text>
      </symbol>`;

    case 'kalash':
      return `<symbol id="x" viewBox="0 0 60 70">
        <!-- Coconut -->
        <path d="M30 12c-4 5-6 9-6 13h12c0-4-2-8-6-13z" fill="url(#gg)"/>
        <!-- Mango leaves -->
        <path d="M24 25C17 21 12 24 9 29c6 1 12-1 15-4z" fill="url(#gg)"/>
        <path d="M36 25c7-4 12-1 15 4-6 1-12-1-15-4z" fill="url(#gg)"/>
        <!-- Neck & Rim -->
        <rect x="22" y="25" width="16" height="4" rx="2" fill="url(#gg)"/>
        <!-- Pot (Lota) -->
        <path d="M22 29c-8 3-10 16-3 23 4 4 18 4 22 0 7-7 5-20-3-23h-16z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.75"/>
        <!-- Base -->
        <rect x="23" y="52" width="14" height="3" rx="1.5" fill="url(#gg)"/>
        <!-- Swastik detail on pot -->
        <path d="M27 38h6M30 35v6M27 35v3M33 41v-3" stroke="#8a2a3d" stroke-width="1.2" stroke-linecap="round"/>
      </symbol>`;

    case 'peacock':
      return `<symbol id="x" viewBox="0 0 60 70">
        <!-- Peacock Head & Crest -->
        <circle cx="25" cy="18" r="4" fill="url(#gg)"/>
        <path d="M25 14v-4M23 14l-2-4M27 14l2-4" stroke="url(#gg)" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M22 18l-5 1 4 2z" fill="url(#gg)"/>
        <!-- Graceful Neck -->
        <path d="M25 22c-1 8 5 12 7 17 2 6-2 11-7 13" stroke="url(#gg)" stroke-width="3" fill="none" stroke-linecap="round"/>
        <!-- Feather plumes -->
        <path d="M32 30c8-4 17-2 19 6-1 5-7 8-15 4" fill="none" stroke="url(#gg)" stroke-width="2"/>
        <circle cx="45" cy="34" r="3" fill="url(#gg)"/>
        <path d="M30 40c10-2 18 3 18 11-2 5-9 7-17 1" fill="none" stroke="url(#gg)" stroke-width="2"/>
        <circle cx="42" cy="47" r="3" fill="url(#gg)"/>
      </symbol>`;

    case 'lotus':
      return `<symbol id="x" viewBox="0 0 60 70">
        <!-- Central Petal -->
        <path d="M30 16c-5 9-6 18 0 26 6-8 5-17 0-26z" fill="url(#gg)"/>
        <!-- Left Petal -->
        <path d="M28 22c-8 6-12 14-8 20 6 0 10-6 10-12" fill="url(#gg)" opacity="0.9"/>
        <!-- Right Petal -->
        <path d="M32 22c8 6 12 14 8 20-6 0-10-6-10-12" fill="url(#gg)" opacity="0.9"/>
        <!-- Outer Left Petal -->
        <path d="M22 30c-9 4-13 11-9 15 6 1 11-4 12-9" fill="url(#gg)" opacity="0.75"/>
        <!-- Outer Right Petal -->
        <path d="M38 30c9 4 13 11 9 15-6 1-11-4-12-9" fill="url(#gg)" opacity="0.75"/>
        <!-- Base / Leaf -->
        <path d="M12 47c12 5 24 5 36 0-4-3-14-4-18-2-4-2-14-1-18 2z" fill="url(#gg)"/>
      </symbol>`;

    case 'crescent':
      return `<symbol id="x" viewBox="0 0 60 70">
        <!-- Crescent Moon -->
        <path d="M34 14c-12 2-19 13-17 24s12 19 23 17c-11-3-17-14-13-24 3-7 9-13 7-17z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.5"/>
        <!-- Star inside crescent cradle -->
        <path d="M39 27l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="url(#gg)"/>
      </symbol>`;

    case 'islamic-star':
      return `<symbol id="x" viewBox="0 0 60 70">
        <!-- 8-pointed star (Rub el Hizb) -->
        <rect x="15" y="20" width="30" height="30" fill="none" stroke="url(#gg)" stroke-width="2.5" rx="3"/>
        <rect x="15" y="20" width="30" height="30" fill="none" stroke="url(#gg)" stroke-width="2.5" rx="3" transform="rotate(45 30 35)"/>
        <circle cx="30" cy="35" r="7" fill="url(#gg)"/>
        <circle cx="30" cy="35" r="3" fill="#ffffff"/>
      </symbol>`;

    case 'ik-onkar':
      return `<symbol id="x" viewBox="0 0 60 70">
        <!-- Ik Onkar Sacred Gurmukhi Calligraphy -->
        <circle cx="30" cy="35" r="27" fill="none" stroke="url(#gg)" stroke-width="1.5"/>
        <text x="27" y="48" text-anchor="middle" font-family="'Gurmukhi MN', 'Noto Sans Gurmukhi', sans-serif" font-size="34" font-weight="bold" fill="url(#gg)">ੴ</text>
      </symbol>`;

    case 'khanda':
      return `<symbol id="x" viewBox="0 0 60 70">
        <!-- Central Double-edged Khanda -->
        <path d="M29 8h2v36h-2z" fill="url(#gg)"/>
        <path d="M30 4l4 8h-8z" fill="url(#gg)"/>
        <!-- Chakkar (Circle) -->
        <circle cx="30" cy="30" r="12" fill="none" stroke="url(#gg)" stroke-width="3"/>
        <!-- Left Kirpan (Sword) -->
        <path d="M14 48c0-14 8-24 13-26-2 6-3 14 0 22-4 2-8 3-13 4z" fill="url(#gg)"/>
        <!-- Right Kirpan (Sword) -->
        <path d="M46 48c0-14-8-24-13-26 2 6 3 14 0 22 4 2 8 3 13 4z" fill="url(#gg)"/>
        <!-- Bottom Hilt -->
        <path d="M24 50h12v4H24z" fill="url(#gg)"/>
      </symbol>`;

    case 'star':
    default:
      return `<symbol id="x" viewBox="0 0 60 70">
        <path d="M30 12l4 14 14 4-14 4-4 14-4-14-14-4 14-4z" fill="url(#gg)" stroke="#8a6420" stroke-width="0.75"/>
        <circle cx="30" cy="30" r="3" fill="#ffffff" opacity="0.9"/>
      </symbol>`;
  }
}

function formatDateDisplay(dateStr: string): { dayName: string; dayNum: string; monthYear: string } {
  if (!dateStr) return { dayName: 'Thursday', dayNum: '10', monthYear: 'December 2026' };
  try {
    const d = new Date(dateStr + 'T12:00:00');
    if (isNaN(d.getTime())) return { dayName: 'Thursday', dayNum: '10', monthYear: 'December 2026' };
    const dayName = d.toLocaleDateString('en-US', { weekday: 'long' });
    const dayNum = d.toLocaleDateString('en-US', { day: 'numeric' });
    const monthYear = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    return { dayName, dayNum, monthYear };
  } catch {
    return { dayName: 'Thursday', dayNum: '10', monthYear: 'December 2026' };
  }
}

function formatFullDateDisplay(dateStr: string): string {
  if (!dateStr) return 'Thursday, 10 December 2026';
  try {
    const d = new Date(dateStr + 'T12:00:00');
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    return dateStr;
  }
}

function generateGoogleCalendarUrl(event: WeddingEvent, groom: string, bride: string): string {
  const title = encodeURIComponent(`${groom} & ${bride} Wedding - ${event.title}`);
  let dateParam = '20261210T050000Z/20261210T070000Z';
  if (event.date) {
    const cleanDate = event.date.replace(/-/g, '');
    dateParam = `${cleanDate}T050000Z/${cleanDate}T080000Z`;
  }
  const location = encodeURIComponent(`${event.venue}, ${event.city}`);
  const details = encodeURIComponent(`${event.title} at ${event.time}. Looking forward to celebrating together!`);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dateParam}&location=${location}&details=${details}`;
}

function renderBackgroundStyleCss(style: BackgroundStyle, theme: ThemeColors): string {
  switch (style) {
    case 'sparkle-stars':
      return `
        .bg-star{position:absolute;pointer-events:none;animation:starTwinkle 3.2s ease-in-out infinite}
        @keyframes starTwinkle{0%,100%{opacity:.2;transform:scale(.8) rotate(0deg)}50%{opacity:1;transform:scale(1.25) rotate(45deg)}}
        .bg-star.a{top:8%;left:8%;animation-delay:0s}
        .bg-star.b{top:16%;right:10%;animation-delay:.7s}
        .bg-star.c{bottom:22%;left:10%;animation-delay:1.4s}
        .bg-star.d{bottom:10%;right:12%;animation-delay:2.1s}
        .bg-star.e{top:46%;right:5%;animation-delay:1.1s}
        .bg-star.f{top:54%;left:5%;animation-delay:1.8s}
        .star-glow{position:absolute;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.6) 0%,rgba(185,138,46,.15) 50%,transparent 70%);filter:blur(18px);pointer-events:none}
        .star-glow.a{top:-30px;left:-30px}.star-glow.b{bottom:-30px;right:-30px}
      `;
    case 'rose-petals':
      return `
        .bg-petal{position:absolute;pointer-events:none;width:24px;height:32px;border-radius:70% 0 70% 0;background:linear-gradient(135deg,${theme.accentLight},${theme.primary});opacity:.75;box-shadow:0 4px 12px rgba(0,0,0,.15);animation:petalDrift 5s ease-in-out infinite alternate}
        @keyframes petalDrift{0%{transform:translate(0,0) rotate(15deg)}50%{transform:translate(8px,-12px) rotate(45deg)}100%{transform:translate(-6px,10px) rotate(-10deg)}}
        .bg-petal.a{top:8%;left:12%;width:28px;height:36px;animation-delay:0s}
        .bg-petal.b{top:18%;right:14%;width:22px;height:28px;animation-delay:.8s;transform:rotate(80deg)}
        .bg-petal.c{bottom:26%;left:8%;width:20px;height:26px;animation-delay:1.6s;transform:rotate(-45deg)}
        .bg-petal.d{bottom:12%;right:16%;width:30px;height:40px;animation-delay:2.4s}
        .bg-petal.e{top:50%;left:5%;width:18px;height:24px;animation-delay:1.2s}
      `;
    case 'royal-mandala':
      return `
        .bg-mandala{position:absolute;pointer-events:none;opacity:.28;color:${theme.accent};animation:mandalaRotate 45s linear infinite}
        @keyframes mandalaRotate{to{transform:rotate(360deg)}}
        .bg-mandala.tl{top:-70px;left:-70px;width:230px;height:230px}
        .bg-mandala.br{bottom:-80px;right:-80px;width:250px;height:250px;animation-direction:reverse}
        .mandala-center{position:absolute;width:min(90vw,380px);aspect-ratio:1;border-radius:50%;border:1px dashed ${theme.accent};opacity:.25;top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none}
      `;
    case 'gold-confetti':
      return `
        .bg-conf{position:absolute;pointer-events:none;animation:confShimmer 3.5s ease-in-out infinite}
        @keyframes confShimmer{0%,100%{transform:translateY(0) rotate(0deg);opacity:.4}50%{transform:translateY(-14px) rotate(180deg);opacity:.9}}
        .bg-conf.c1{top:12%;left:16%;width:14px;height:8px;background:${theme.accent};animation-delay:0s}
        .bg-conf.c2{top:22%;right:18%;width:10px;height:14px;background:${theme.accentLight};animation-delay:.6s}
        .bg-conf.c3{bottom:28%;left:12%;width:12px;height:12px;border-radius:50%;background:${theme.accent};animation-delay:1.2s}
        .bg-conf.c4{bottom:14%;right:15%;width:15px;height:9px;background:${theme.accentLight};animation-delay:1.8s}
        .bg-conf.c5{top:46%;right:8%;width:9px;height:15px;background:${theme.accent};animation-delay:2.4s}
        .bg-conf.c6{top:58%;left:8%;width:12px;height:7px;background:${theme.accentLight};animation-delay:1s}
      `;
    case 'clean-minimal':
      return `
        .silk-glow{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(255,255,255,.9) 0%,${theme.bgLight} 45%,${theme.bgDark} 100%);pointer-events:none}
        .silk-ring{position:absolute;width:min(85vw,360px);aspect-ratio:1;border-radius:50%;border:1px solid ${theme.accent};opacity:.2;top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none}
      `;
    case 'royal-diyas':
      return `
        .bg-diya{position:absolute;pointer-events:none;animation:diyaFlicker 2.5s ease-in-out infinite}
        @keyframes diyaFlicker{0%,100%{opacity:.8;transform:scale(1)}50%{opacity:1;transform:scale(1.15) translateY(-3px)}}
        .bg-diya.a{bottom:14%;left:10%;animation-delay:0s}
        .bg-diya.b{bottom:14%;right:10%;animation-delay:.7s}
        .bg-diya.c{top:10%;left:12%;animation-delay:1.4s}
        .bg-diya.d{top:10%;right:12%;animation-delay:2.1s}
        .diya-halo{position:absolute;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(255,215,0,.25) 0%,transparent 70%);filter:blur(15px);pointer-events:none}
      `;
    case 'eucalyptus-leaves':
      return `
        .bg-leaf{position:absolute;pointer-events:none;opacity:.75;animation:leafSway 5.5s ease-in-out infinite alternate}
        @keyframes leafSway{0%{transform:translate(0,0) rotate(0deg)}100%{transform:translate(10px,-10px) rotate(22deg)}}
        .bg-leaf.a{top:8%;left:8%;animation-delay:0s}
        .bg-leaf.b{top:16%;right:10%;animation-delay:1s}
        .bg-leaf.c{bottom:20%;left:10%;animation-delay:2s}
        .bg-leaf.d{bottom:10%;right:12%;animation-delay:3s}
      `;
    case 'crystal-bokeh':
      return `
        .bg-bokeh{position:absolute;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,255,255,.8) 0%,rgba(212,175,55,.2) 50%,transparent 70%);filter:blur(6px);animation:bokehPulse 4s ease-in-out infinite alternate}
        @keyframes bokehPulse{0%{transform:scale(.75);opacity:.25}100%{transform:scale(1.3);opacity:.85}}
        .bg-bokeh.a{width:160px;height:160px;top:6%;left:8%;animation-delay:0s}
        .bg-bokeh.b{width:220px;height:220px;bottom:8%;right:8%;animation-delay:1.5s}
        .bg-bokeh.c{width:120px;height:120px;top:45%;right:5%;animation-delay:2.5s}
        .bg-bokeh.d{width:140px;height:140px;top:55%;left:5%;animation-delay:3.2s}
      `;
    case 'royal-fireworks':
      return `
        .bg-firework{position:absolute;pointer-events:none;animation:fwBurst 3.8s ease-out infinite}
        @keyframes fwBurst{0%{transform:scale(.2);opacity:0}40%{transform:scale(1);opacity:.95}100%{transform:scale(1.35);opacity:0}}
        .bg-firework.a{top:8%;left:10%;width:120px;height:120px;animation-delay:0s}
        .bg-firework.b{top:16%;right:10%;width:140px;height:140px;animation-delay:1.2s}
        .bg-firework.c{bottom:22%;left:8%;width:110px;height:110px;animation-delay:2.4s}
        .bg-firework.d{bottom:12%;right:12%;width:130px;height:130px;animation-delay:1.8s}
      `;
    case 'sky-lanterns':
      return `
        .bg-lantern{position:absolute;pointer-events:none;animation:lanternFloat 6.5s ease-in-out infinite alternate}
        @keyframes lanternFloat{0%{transform:translateY(0) rotate(-3deg);opacity:.6}100%{transform:translateY(-22px) rotate(4deg);opacity:.95}}
        .bg-lantern.a{bottom:14%;left:10%;animation-delay:0s}
        .bg-lantern.b{bottom:26%;right:10%;animation-delay:1.6s}
        .bg-lantern.c{top:18%;left:8%;animation-delay:3.2s}
        .bg-lantern.d{top:10%;right:12%;animation-delay:4.8s}
      `;
    case 'golden-butterflies':
      return `
        .bg-fly{position:absolute;pointer-events:none;animation:flyFlutter 4.5s ease-in-out infinite alternate}
        @keyframes flyFlutter{0%{transform:translate(0,0) rotate(10deg) scaleX(1)}50%{transform:translate(14px,-14px) rotate(22deg) scaleX(.7)}100%{transform:translate(-8px,8px) rotate(-10deg) scaleX(1)}}
        .bg-fly.a{top:12%;left:12%;animation-delay:0s}
        .bg-fly.b{top:22%;right:12%;animation-delay:.9s}
        .bg-fly.c{bottom:24%;left:10%;animation-delay:1.8s}
        .bg-fly.d{bottom:12%;right:14%;animation-delay:2.7s}
      `;
    case 'silk-orbs':
    default:
      return `
        .rose{position:absolute;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#ffffff 0%,${theme.bgDark} 30%,${theme.primary} 75%,transparent 78%);filter:blur(2px);opacity:.6;pointer-events:none}
        .rose.a{top:-30px;left:-40px}.rose.b{bottom:-34px;right:-44px;width:190px;height:190px}.rose.c{top:18%;right:-60px;width:120px;height:120px;filter:blur(5px);opacity:.45}.rose.d{bottom:20%;left:-56px;width:110px;height:110px;filter:blur(5px);opacity:.45}
      `;
  }
}

function renderBackgroundCoverElements(style: BackgroundStyle, theme: ThemeColors): string {
  switch (style) {
    case 'sparkle-stars':
      return `
        <div class="star-glow a"></div><div class="star-glow b"></div>
        <svg class="bg-star a" width="36" height="36" viewBox="0 0 24 24"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" fill="${theme.accent}"/></svg>
        <svg class="bg-star b" width="28" height="28" viewBox="0 0 24 24"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" fill="${theme.accentLight}"/></svg>
        <svg class="bg-star c" width="32" height="32" viewBox="0 0 24 24"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" fill="${theme.accent}"/></svg>
        <svg class="bg-star d" width="24" height="24" viewBox="0 0 24 24"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" fill="${theme.accentLight}"/></svg>
        <svg class="bg-star e" width="20" height="20" viewBox="0 0 24 24"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" fill="${theme.accent}"/></svg>
        <svg class="bg-star f" width="22" height="22" viewBox="0 0 24 24"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" fill="${theme.accentLight}"/></svg>
      `;
    case 'rose-petals':
      return `
        <div class="bg-petal a"></div><div class="bg-petal b"></div><div class="bg-petal c"></div><div class="bg-petal d"></div><div class="bg-petal e"></div>
      `;
    case 'royal-mandala':
      return `
        <svg class="bg-mandala tl" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3,3"/><circle cx="50" cy="50" r="22" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M50 5v90M5 50h90M18 18l64 64M18 82l64-64" stroke="currentColor" stroke-width="0.8"/></svg>
        <svg class="bg-mandala br" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3,3"/><circle cx="50" cy="50" r="22" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M50 5v90M5 50h90M18 18l64 64M18 82l64-64" stroke="currentColor" stroke-width="0.8"/></svg>
        <div class="mandala-center"></div>
      `;
    case 'gold-confetti':
      return `
        <div class="bg-conf c1"></div><div class="bg-conf c2"></div><div class="bg-conf c3"></div><div class="bg-conf c4"></div><div class="bg-conf c5"></div><div class="bg-conf c6"></div>
      `;
    case 'clean-minimal':
      return `
        <div class="silk-glow"></div><div class="silk-ring"></div>
      `;
    case 'royal-diyas':
      return `
        <div class="diya-halo" style="bottom:6%;left:4%"></div>
        <div class="diya-halo" style="bottom:6%;right:4%"></div>
        <svg class="bg-diya a" width="46" height="38" viewBox="0 0 50 40"><path d="M10 24c4 9 26 9 30 0-4-3-26-3-30 0z" fill="${theme.accent}"/><path d="M25 8c-3 4-3 9 0 13 3-4 3-9 0-13z" fill="#ffb703" class="diya-flame"/><circle cx="25" cy="18" r="2.5" fill="#fff"/></svg>
        <svg class="bg-diya b" width="46" height="38" viewBox="0 0 50 40"><path d="M10 24c4 9 26 9 30 0-4-3-26-3-30 0z" fill="${theme.accent}"/><path d="M25 8c-3 4-3 9 0 13 3-4 3-9 0-13z" fill="#ffb703" class="diya-flame"/><circle cx="25" cy="18" r="2.5" fill="#fff"/></svg>
        <svg class="bg-diya c" width="36" height="30" viewBox="0 0 50 40"><path d="M10 24c4 9 26 9 30 0-4-3-26-3-30 0z" fill="${theme.accentLight}"/><path d="M25 8c-3 4-3 9 0 13 3-4 3-9 0-13z" fill="#ffb703" class="diya-flame"/></svg>
        <svg class="bg-diya d" width="36" height="30" viewBox="0 0 50 40"><path d="M10 24c4 9 26 9 30 0-4-3-26-3-30 0z" fill="${theme.accentLight}"/><path d="M25 8c-3 4-3 9 0 13 3-4 3-9 0-13z" fill="#ffb703" class="diya-flame"/></svg>
      `;
    case 'eucalyptus-leaves':
      return `
        <svg class="bg-leaf a" width="48" height="48" viewBox="0 0 50 50"><path d="M25 5C15 15 12 35 25 45c10-10 13-30 0-40z" fill="${theme.primary}" opacity=".8"/><path d="M25 5v40M25 20c-5-2-9-1-11 2M25 30c5-2 9-1 11 2" stroke="${theme.accentLight}" stroke-width="1.2" fill="none"/></svg>
        <svg class="bg-leaf b" width="42" height="42" viewBox="0 0 50 50"><path d="M25 5C15 15 12 35 25 45c10-10 13-30 0-40z" fill="${theme.accent}" opacity=".8"/><path d="M25 5v40" stroke="${theme.accentLight}" stroke-width="1.2"/></svg>
        <svg class="bg-leaf c" width="36" height="36" viewBox="0 0 50 50"><path d="M25 5C15 15 12 35 25 45c10-10 13-30 0-40z" fill="${theme.primary}" opacity=".7"/></svg>
        <svg class="bg-leaf d" width="40" height="40" viewBox="0 0 50 50"><path d="M25 5C15 15 12 35 25 45c10-10 13-30 0-40z" fill="${theme.accent}" opacity=".7"/></svg>
      `;
    case 'crystal-bokeh':
      return `
        <div class="bg-bokeh a"></div><div class="bg-bokeh b"></div><div class="bg-bokeh c"></div><div class="bg-bokeh d"></div>
      `;
    case 'royal-fireworks':
      return `
        <svg class="bg-firework a" viewBox="0 0 100 100"><circle cx="50" cy="50" r="3" fill="#fff"/><path d="M50 15v15M50 70v15M15 50h15M70 50h15M25 25l11 11M64 64l11 11M25 75l11-11M64 36l11-11" stroke="${theme.accent}" stroke-width="2.5" stroke-linecap="round"/></svg>
        <svg class="bg-firework b" viewBox="0 0 100 100"><circle cx="50" cy="50" r="3" fill="#fff"/><path d="M50 15v15M50 70v15M15 50h15M70 50h15M25 25l11 11M64 64l11 11M25 75l11-11M64 36l11-11" stroke="${theme.accentLight}" stroke-width="2.5" stroke-linecap="round"/></svg>
        <svg class="bg-firework c" viewBox="0 0 100 100"><circle cx="50" cy="50" r="2.5" fill="#fff"/><path d="M50 20v12M50 68v12M20 50h12M68 50h12" stroke="${theme.accent}" stroke-width="2" stroke-linecap="round"/></svg>
        <svg class="bg-firework d" viewBox="0 0 100 100"><circle cx="50" cy="50" r="2.5" fill="#fff"/><path d="M50 20v12M50 68v12M20 50h12M68 50h12" stroke="${theme.accentLight}" stroke-width="2" stroke-linecap="round"/></svg>
      `;
    case 'sky-lanterns':
      return `
        <svg class="bg-lantern a" width="38" height="48" viewBox="0 0 40 50"><path d="M10 10c0-6 20-6 20 0l-3 30c-2 4-12 4-14 0z" fill="${theme.accent}" opacity=".85"/><circle cx="20" cy="38" r="4" fill="#fff"/><circle cx="20" cy="38" r="8" fill="#ffb703" opacity=".4"/></svg>
        <svg class="bg-lantern b" width="32" height="42" viewBox="0 0 40 50"><path d="M10 10c0-6 20-6 20 0l-3 30c-2 4-12 4-14 0z" fill="${theme.primary}" opacity=".85"/><circle cx="20" cy="38" r="3.5" fill="#fff"/><circle cx="20" cy="38" r="7" fill="#ffb703" opacity=".4"/></svg>
        <svg class="bg-lantern c" width="26" height="34" viewBox="0 0 40 50"><path d="M10 10c0-6 20-6 20 0l-3 30c-2 4-12 4-14 0z" fill="${theme.accentLight}" opacity=".75"/><circle cx="20" cy="38" r="3" fill="#fff"/></svg>
        <svg class="bg-lantern d" width="30" height="38" viewBox="0 0 40 50"><path d="M10 10c0-6 20-6 20 0l-3 30c-2 4-12 4-14 0z" fill="${theme.accent}" opacity=".8"/><circle cx="20" cy="38" r="3" fill="#fff"/></svg>
      `;
    case 'golden-butterflies':
      return `
        <svg class="bg-fly a" width="36" height="36" viewBox="0 0 40 40"><path d="M20 18c-6-10-16-6-14 2 2 6 12 6 14 0M20 18c6-10 16-6 14 2-2 6-12 6-14 0M20 22c-5 6-12 5-10 0 2-4 8-2 10 0M20 22c5 6 12 5 10 0-2-4-8-2-10 0" fill="${theme.accent}" opacity=".9"/><line x1="20" y1="12" x2="20" y2="28" stroke="#fff" stroke-width="1.5"/></svg>
        <svg class="bg-fly b" width="30" height="30" viewBox="0 0 40 40"><path d="M20 18c-6-10-16-6-14 2 2 6 12 6 14 0M20 18c6-10 16-6 14 2-2 6-12 6-14 0M20 22c-5 6-12 5-10 0 2-4 8-2 10 0M20 22c5 6 12 5 10 0-2-4-8-2-10 0" fill="${theme.accentLight}" opacity=".9"/><line x1="20" y1="12" x2="20" y2="28" stroke="#fff" stroke-width="1.5"/></svg>
        <svg class="bg-fly c" width="24" height="24" viewBox="0 0 40 40"><path d="M20 18c-6-10-16-6-14 2 2 6 12 6 14 0M20 18c6-10 16-6 14 2-2 6-12 6-14 0" fill="${theme.accent}" opacity=".8"/></svg>
        <svg class="bg-fly d" width="28" height="28" viewBox="0 0 40 40"><path d="M20 18c-6-10-16-6-14 2 2 6 12 6 14 0M20 18c6-10 16-6 14 2-2 6-12 6-14 0" fill="${theme.accentLight}" opacity=".8"/></svg>
      `;
    case 'silk-orbs':
    default:
      return `
        <div class="rose a"></div><div class="rose b"></div><div class="rose c"></div><div class="rose d"></div>
      `;
  }
}

function renderAmbientBackgroundElements(style: BackgroundStyle, theme: ThemeColors): string {
  if (style === 'clean-minimal') return '';
  if (style === 'sparkle-stars') {
    return `
      <div class="dec a"><svg class="bg-star" width="30" height="30" viewBox="0 0 24 24"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" fill="${theme.accent}"/></svg></div>
      <div class="dec b"><svg class="bg-star" width="24" height="24" viewBox="0 0 24 24"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" fill="${theme.accentLight}"/></svg></div>
    `;
  }
  if (style === 'rose-petals') {
    return `
      <div class="dec a"><div class="bg-petal" style="position:static"></div></div>
      <div class="dec b"><div class="bg-petal" style="position:static;width:30px;height:38px"></div></div>
    `;
  }
  if (style === 'royal-mandala') {
    return `
      <div class="dec a"><svg width="120" height="120" viewBox="0 0 100 100" style="opacity:0.2;color:${theme.accent}"><circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M50 5v90M5 50h90" stroke="currentColor" stroke-width="0.8"/></svg></div>
      <div class="dec b"><svg width="140" height="140" viewBox="0 0 100 100" style="opacity:0.2;color:${theme.accent}"><circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M50 5v90M5 50h90" stroke="currentColor" stroke-width="0.8"/></svg></div>
    `;
  }
  if (style === 'gold-confetti') {
    return `
      <div class="dec a"><div class="bg-conf" style="position:static;width:14px;height:14px;border-radius:50%;background:${theme.accent}"></div></div>
      <div class="dec b"><div class="bg-conf" style="position:static;width:12px;height:8px;background:${theme.accentLight}"></div></div>
    `;
  }
  if (style === 'royal-diyas') {
    return `
      <div class="dec a"><svg width="34" height="28" viewBox="0 0 50 40"><path d="M10 24c4 9 26 9 30 0-4-3-26-3-30 0z" fill="${theme.accent}"/><path d="M25 8c-3 4-3 9 0 13 3-4 3-9 0-13z" fill="#ffb703"/></svg></div>
      <div class="dec b"><svg width="34" height="28" viewBox="0 0 50 40"><path d="M10 24c4 9 26 9 30 0-4-3-26-3-30 0z" fill="${theme.accent}"/><path d="M25 8c-3 4-3 9 0 13 3-4 3-9 0-13z" fill="#ffb703"/></svg></div>
    `;
  }
  if (style === 'eucalyptus-leaves') {
    return `
      <div class="dec a"><svg width="36" height="36" viewBox="0 0 50 50"><path d="M25 5C15 15 12 35 25 45c10-10 13-30 0-40z" fill="${theme.primary}" opacity=".7"/></svg></div>
      <div class="dec b"><svg width="36" height="36" viewBox="0 0 50 50"><path d="M25 5C15 15 12 35 25 45c10-10 13-30 0-40z" fill="${theme.accent}" opacity=".7"/></svg></div>
    `;
  }
  if (style === 'crystal-bokeh') {
    return `
      <div class="dec a"><div style="width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.7),transparent 70%);filter:blur(5px)"></div></div>
      <div class="dec b"><div style="width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,rgba(212,175,55,.2),transparent 70%);filter:blur(5px)"></div></div>
    `;
  }
  if (style === 'sky-lanterns') {
    return `
      <div class="dec a"><svg width="24" height="32" viewBox="0 0 40 50"><path d="M10 10c0-6 20-6 20 0l-3 30c-2 4-12 4-14 0z" fill="${theme.accent}" opacity=".8"/><circle cx="20" cy="38" r="3" fill="#fff"/></svg></div>
      <div class="dec b"><svg width="28" height="36" viewBox="0 0 40 50"><path d="M10 10c0-6 20-6 20 0l-3 30c-2 4-12 4-14 0z" fill="${theme.primary}" opacity=".8"/><circle cx="20" cy="38" r="3" fill="#fff"/></svg></div>
    `;
  }
  if (style === 'golden-butterflies') {
    return `
      <div class="dec a"><svg width="24" height="24" viewBox="0 0 40 40"><path d="M20 18c-6-10-16-6-14 2 2 6 12 6 14 0M20 18c6-10 16-6 14 2-2 6-12 6-14 0" fill="${theme.accent}" opacity=".8"/></svg></div>
      <div class="dec b"><svg width="26" height="26" viewBox="0 0 40 40"><path d="M20 18c-6-10-16-6-14 2 2 6 12 6 14 0M20 18c6-10 16-6 14 2-2 6-12 6-14 0" fill="${theme.accentLight}" opacity=".8"/></svg></div>
    `;
  }
  return `
    <div class="dec a"><div class="rose" style="position:static"></div></div>
    <div class="dec b"><div class="rose" style="position:static;width:170px;height:170px"></div></div>
  `;
}

function renderCoverCss(style: CoverStyle, theme: ThemeColors, isDarkTheme: boolean): string {
  switch (style) {
    case 'royal-envelope':
      return `
        #bk.cov-envelope{position:relative;width:min(78vw,300px);aspect-ratio:4/2.9;transform-style:preserve-3d;transition:transform 1.4s cubic-bezier(.5,0,.2,1);cursor:pointer;border:0;background:none;padding:0;z-index:2}
        .env-back{position:absolute;inset:0;background:linear-gradient(145deg,#2e0d15,var(--wine) 65%,#1a070c);border-radius:8px;box-shadow:0 20px 45px rgba(0,0,0,.45)}
        .env-card{position:absolute;inset:10px 12px;background:linear-gradient(180deg,#fff,var(--ivory));border:1.5px solid var(--gold);border-radius:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:12px;box-shadow:0 4px 15px rgba(0,0,0,.2);transition:transform 1.3s cubic-bezier(.2,.8,.2,1);z-index:1}
        .env-card .cr{width:36px;height:46px}
        .env-card b{font:600 16px 'Playfair Display',serif;color:var(--wine);line-height:1.2}
        .env-card small{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold)}
        .env-pocket{position:absolute;inset:0;background:linear-gradient(to top,var(--wine) 60%,rgba(0,0,0,.15));clip-path:polygon(0 40%,50% 100%,100% 40%,100% 100%,0 100%);border-radius:0 0 8px 8px;z-index:2}
        .env-flap{position:absolute;top:0;left:0;right:0;height:62%;background:linear-gradient(135deg,#731f31,var(--wine));clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top center;transition:transform 1.1s cubic-bezier(.4,0,.2,1);z-index:3;border-radius:8px 8px 0 0}
        .env-seal{position:absolute;top:54%;left:50%;transform:translate(-50%,-50%);width:48px;height:48px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#e8d39f,var(--gold) 60%,#7a591a);box-shadow:0 3px 10px rgba(0,0,0,.4),inset 0 0 0 2px rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center;z-index:4;transition:all .8s}
        .env-seal svg{width:24px;height:24px}
        body.op #bk.cov-envelope{transform:scale(2)}
        body.op #bk.cov-envelope .env-flap{transform:rotateX(180deg);z-index:0}
        body.op #bk.cov-envelope .env-seal{opacity:0;transform:translate(-50%,-50%) scale(1.6)}
        body.op #bk.cov-envelope .env-card{transform:translateY(-60%) scale(1.04)}
      `;

    case 'gatefold-doors':
      return `
        #bk.cov-doors{position:relative;width:min(72vw,270px);aspect-ratio:3/4.2;perspective:1000px;transform-style:preserve-3d;transition:transform 1.5s cubic-bezier(.5,0,.2,1);cursor:pointer;border:0;background:none;padding:0;z-index:2}
        .doors-frame{position:absolute;inset:0;display:flex;border:3px solid var(--gold);border-radius:6px;overflow:hidden;box-shadow:0 20px 45px rgba(0,0,0,.5);background:var(--ivory)}
        .door{flex:1;height:100%;background:linear-gradient(135deg,#5e1725,var(--wine) 65%,#3d0e17);transform-style:preserve-3d;transition:transform 1.4s cubic-bezier(.5,0,.2,1);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;box-shadow:inset 0 0 0 4px var(--gold);color:var(--gold2)}
        .door.d-l{transform-origin:left center;border-right:1px solid var(--gold)}
        .door.d-r{transform-origin:right center}
        .door .cr{width:40px;height:50px}
        .door-knob{width:10px;height:28px;border-radius:5px;background:linear-gradient(#f6e3a8,var(--gold),#8a6420);box-shadow:0 2px 5px rgba(0,0,0,.4);margin:10px 0}
        body.op #bk.cov-doors{transform:scale(2.2)}
        body.op #bk.cov-doors .door.d-l{transform:rotateY(-110deg)}
        body.op #bk.cov-doors .door.d-r{transform:rotateY(110deg)}
      `;

    case 'royal-scroll':
      return `
        #bk.cov-scroll{position:relative;width:min(72vw,280px);height:170px;transition:transform 1.5s cubic-bezier(.5,0,.2,1);cursor:pointer;border:0;background:none;padding:0;z-index:2}
        .sc-roll-wrap{position:relative;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center}
        .sc-rod{width:100%;height:16px;border-radius:8px;background:linear-gradient(#f6e3a8,var(--gold),#8a6420);box-shadow:0 4px 8px rgba(0,0,0,.35);transition:transform 1.3s cubic-bezier(.2,.8,.2,1);position:relative;z-index:2}
        .sc-mid{width:90%;height:120px;background:linear-gradient(180deg,#faf2dd,var(--ivory),#ebd8b2);border-left:2px solid var(--gold);border-right:2px solid var(--gold);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px;position:relative;box-shadow:0 8px 24px rgba(0,0,0,.25);transition:height 1.3s cubic-bezier(.2,.8,.2,1)}
        .sc-ribbon{position:absolute;width:100%;height:16px;background:linear-gradient(90deg,var(--wine),#a3354b);top:50%;left:0;transform:translateY(-50%);box-shadow:0 2px 6px rgba(0,0,0,.3);transition:all .8s;z-index:3}
        .sc-mid-seal{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:42px;height:42px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#f6e3a8,var(--gold),#8a6420);display:flex;align-items:center;justify-content:center;box-shadow:0 3px 8px rgba(0,0,0,.3);z-index:4;transition:all .8s}
        .sc-mid-seal svg{width:22px;height:22px}
        body.op #bk.cov-scroll{transform:scale(2)}
        body.op #bk.cov-scroll .sc-ribbon{opacity:0;transform:translateY(-50%) scale(1.5)}
        body.op #bk.cov-scroll .sc-mid-seal{opacity:0;transform:translate(-50%,-50%) scale(1.5)}
        body.op #bk.cov-scroll .sc-rod.top{transform:translateY(-50px)}
        body.op #bk.cov-scroll .sc-rod.btm{transform:translateY(50px)}
        body.op #bk.cov-scroll .sc-mid{height:220px}
      `;

    case 'classic-book':
    default:
      return `
        #bk.cov-book{position:relative;width:min(66vw,270px);aspect-ratio:3/4.2;transform-style:preserve-3d;transition:transform 1.5s cubic-bezier(.5,0,.2,1);cursor:pointer;border:0;background:none;padding:0;z-index:2;${isDarkTheme ? 'box-shadow:0 0 45px rgba(212,175,55,.25);' : ''}}
        #bk.cov-book .pgs{position:absolute;inset:0;background:var(--ivory);border-radius:4px 10px 10px 4px;box-shadow:0 20px 40px rgba(0,0,0,.45)}
        #bk.cov-book .cv{position:absolute;inset:0;transform-origin:left center;transition:transform 1.5s cubic-bezier(.5,0,.2,1);background:linear-gradient(135deg,#8a2a3d,var(--wine) 55%,#521624);border-radius:4px 10px 10px 4px;box-shadow:inset 0 0 0 7px var(--wine),inset 0 0 0 9px var(--gold),inset 0 0 40px rgba(0,0,0,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:var(--gold2);backface-visibility:hidden;padding:20px}
        #bk.cov-book .cv .cr{width:64px;height:80px}
        #bk.cov-book .cv b{font:500 19px 'Playfair Display',serif;letter-spacing:.04em;line-height:1.2}
        #bk.cov-book .cv small{font-size:11px;letter-spacing:.1em;text-transform:uppercase}
        body.op #bk.cov-book{transform:scale(2.2) translateX(30%)}
        body.op #bk.cov-book .cv{transform:rotateY(-165deg)}
      `;
  }
}

function renderCoverHtml(style: CoverStyle, couple: { groomName: string; brideName: string }): { html: string; hint: string } {
  switch (style) {
    case 'royal-envelope':
      return {
        html: `
          <button id="bk" class="cov-envelope" aria-label="Tap the wax seal to open envelope">
            <div class="env-back"></div>
            <div class="env-card">
              <svg class="cr"><use href="#x"/></svg>
              <b>${escapeHtml(couple.groomName)} &amp; ${escapeHtml(couple.brideName)}</b>
              <small>Wedding Invitation</small>
            </div>
            <div class="env-pocket"></div>
            <div class="env-flap"></div>
            <div class="env-seal">
              <svg class="cr"><use href="#x"/></svg>
            </div>
          </button>
        `,
        hint: 'Tap the wax seal to open',
      };

    case 'gatefold-doors':
      return {
        html: `
          <button id="bk" class="cov-doors" aria-label="Tap to open the palace doors">
            <div class="doors-frame">
              <div class="door d-l">
                <svg class="cr"><use href="#x"/></svg>
                <div class="door-knob"></div>
              </div>
              <div class="door d-r">
                <div class="door-knob"></div>
                <b>${escapeHtml(couple.groomName)} &amp; ${escapeHtml(couple.brideName)}</b>
                <small>Wedding invitation</small>
              </div>
            </div>
          </button>
        `,
        hint: 'Tap the palace doors to enter',
      };

    case 'royal-scroll':
      return {
        html: `
          <button id="bk" class="cov-scroll" aria-label="Tap to unroll the royal decree">
            <div class="sc-roll-wrap">
              <div class="sc-rod top"></div>
              <div class="sc-mid">
                <div class="sc-ribbon"></div>
                <div class="sc-mid-seal"><svg class="cr"><use href="#x"/></svg></div>
                <b>${escapeHtml(couple.groomName)} &amp; ${escapeHtml(couple.brideName)}</b>
                <small style="color:var(--wine)">Royal Decree</small>
              </div>
              <div class="sc-rod btm"></div>
            </div>
          </button>
        `,
        hint: 'Tap to unroll the invitation',
      };

    case 'classic-book':
    default:
      return {
        html: `
          <button id="bk" class="cov-book" aria-label="Tap the book to open">
            <div class="pgs"></div>
            <div class="cv">
              <svg class="cr"><use href="#x"/></svg>
              <b>${escapeHtml(couple.groomName)} &amp; ${escapeHtml(couple.brideName)}</b>
              <small>Wedding invitation</small>
            </div>
          </button>
        `,
        hint: 'Tap the book to open',
      };
  }
}

function renderRevealEffectCss(effect: RevealEffect, theme: ThemeColors, isDarkTheme: boolean): string {
  return `
    /* Universal Scrollbar Elimination - Never show scrollbar on any device or element */
    html, body, main, section, div, .car, iframe, * {
      scrollbar-width: none !important;
      -ms-overflow-style: none !important;
    }
    ::-webkit-scrollbar, *::-webkit-scrollbar {
      display: none !important;
      width: 0 !important;
      height: 0 !important;
      background: transparent !important;
    }

    /* Reveal Cascade Animations */
    .rv{opacity:0;transform:translateY(28px);transition:opacity .8s cubic-bezier(.16,1,.3,1),transform .8s cubic-bezier(.16,1,.3,1);will-change:opacity,transform}
    .rv.in{opacity:1;transform:translateY(0)}
    .rv-d1{transition-delay:.15s}
    .rv-d2{transition-delay:.3s}
    .rv-d3{transition-delay:.45s}

    /* Mode 2: Click-Scroll Dock & Navigation */
    .step-dock{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:90;display:flex;align-items:center;gap:10px;background:${isDarkTheme ? 'rgba(15,20,35,0.92)' : 'rgba(255,255,255,0.94)'};backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1.5px solid var(--gold);border-radius:999px;padding:6px 16px;box-shadow:0 8px 30px rgba(0,0,0,${isDarkTheme ? '.5' : '.2'});font-size:12px;opacity:0;pointer-events:none;transition:opacity .5s,transform .5s}
    body.op.mode-click-scroll .step-dock{opacity:1;pointer-events:auto}
    .dock-btn{background:none;border:none;color:${isDarkTheme ? 'var(--gold2)' : 'var(--wine)'};padding:6px 10px;border-radius:999px;cursor:pointer;font-weight:600;display:flex;align-items:center;gap:4px;font-size:12px}
    .dock-btn:hover{background:rgba(185,138,46,0.15)}
    .dock-btn.pri{background:linear-gradient(135deg,#c49b3d,var(--gold) 60%,#8a6420);color:#fff;box-shadow:0 2px 8px rgba(185,138,46,.4);padding:6px 14px}
    .dock-count{font-weight:600;color:var(--gold);font-size:11px;min-width:38px;text-align:center}
    .section-advance{margin-top:20px;text-align:center}
    .btn-advance{display:inline-flex;align-items:center;gap:6px;padding:9px 18px;border-radius:999px;border:1.5px solid var(--gold);background:${isDarkTheme ? 'rgba(255,255,255,0.08)' : 'linear-gradient(to right,var(--ivory),#fff)'};color:${isDarkTheme ? 'var(--gold2)' : 'var(--wine)'};font:600 12px Montserrat,sans-serif;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,${isDarkTheme ? '.3' : '.1'});transition:all .2s}
    .btn-advance:hover{transform:translateY(-2px);border-color:var(--gold2)}

    /* Mode 3: Story Carousel (Horizontal Swipe Cards with Visible Peek-Ahead of Next/Prev Cards) */
    body.mode-carousel{overflow:hidden!important;height:100svh!important}
    body.mode-carousel main{display:flex;flex-direction:row;width:100vw;height:100svh;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;padding:22px 9vw 26px;gap:14px;box-sizing:border-box;scrollbar-width:none!important}
    body.mode-carousel main::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}
    body.mode-carousel .pg{flex:0 0 82vw;min-width:82vw;max-width:330px;height:calc(100svh - 48px);max-height:640px;margin:auto 0;scroll-snap-align:center;overflow-y:auto;scrollbar-width:none!important;border-radius:24px;border:1.5px solid var(--gold);background:${isDarkTheme ? 'linear-gradient(170deg, rgba(255,255,255,0.08), rgba(20,20,35,0.92))' : 'linear-gradient(170deg, rgba(255,255,255,0.95), var(--ivory))'};backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 16px 40px rgba(0,0,0,${isDarkTheme ? '.55' : '.2'});transition:transform 0.35s ease, opacity 0.35s ease, box-shadow 0.35s ease;transform:scale(0.93);opacity:0.65;padding:26px 16px;box-sizing:border-box}
    body.mode-carousel .pg.on{transform:scale(1);opacity:1;box-shadow:0 20px 48px rgba(0,0,0,${isDarkTheme ? '.65' : '.25'})}
    body.mode-carousel .pg::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}
    .story-arrow{position:fixed;top:50%;transform:translateY(-50%);z-index:90;width:38px;height:38px;border-radius:50%;background:${isDarkTheme ? 'rgba(15,20,35,0.85)' : 'rgba(255,255,255,0.85)'};backdrop-filter:blur(8px);border:1.5px solid var(--gold);color:${isDarkTheme ? 'var(--gold2)' : 'var(--wine)'};display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:20px;font-weight:bold;box-shadow:0 4px 14px rgba(0,0,0,${isDarkTheme ? '.4' : '.15'});transition:all .2s;opacity:0;pointer-events:none}
    body.op.mode-carousel .story-arrow{opacity:0.9;pointer-events:auto}
    .story-arrow.prev{left:6px}
    .story-arrow.next{right:6px}

    /* Mode 4: Royal Scroll Decree */
    body.mode-royal-scroll main{max-width:440px;margin:10px auto 30px;background:linear-gradient(180deg,#faf2dd,#f5e6c4 20%,#f5e6c4 80%,#eedbb4);border-left:8px solid #b98a2e;border-right:8px solid #b98a2e;box-shadow:0 20px 60px rgba(0,0,0,.4);position:relative;border-radius:4px}
    .royal-finial{width:108%;height:20px;border-radius:10px;background:linear-gradient(180deg,#f6e3a8,#b98a2e 50%,#7a591a);position:relative;left:-4%;box-shadow:0 4px 12px rgba(0,0,0,.3);z-index:2}

    /* Mode 5: 3D Book Page-Flip */
    body.mode-book-flip .pg{box-shadow:inset 14px 0 28px rgba(0,0,0,${isDarkTheme ? '.4' : '.12'}),inset -14px 0 28px rgba(0,0,0,${isDarkTheme ? '.4' : '.12'})}
  `;
}

export function compileInvitationHtml(data: InvitationData): string {
  const { couple, symbol, theme, events, story, heroPhoto, music, location, rsvp } = data;
  const backgroundStyle = data.backgroundStyle || 'silk-orbs';
  const revealEffect = data.revealEffect || 'scroll-reveal';
  const coverStyle = data.coverStyle || 'classic-book';
  const isDarkTheme: boolean = Boolean(theme.category === 'dark' || (theme.ink && (theme.ink.startsWith('#f') || theme.ink.startsWith('#e'))));
  const { html: coverHtml, hint: coverHint } = renderCoverHtml(coverStyle, couple);

  const mainEvent = events.find(e => e.enabled && e.isMainCountdown) || events.find(e => e.enabled) || events[0];
  const countdownDateStr = mainEvent?.date ? `${mainEvent.date}T10:30:00+05:30` : '2026-12-10T10:30:00+05:30';
  const { dayName, dayNum, monthYear } = formatDateDisplay(mainEvent?.date || '2026-12-10');
  const calUrl = mainEvent ? generateGoogleCalendarUrl(mainEvent, couple.groomName, couple.brideName) : '#';

  const symbolSvg = getSymbolSvg(symbol.type, symbol.monogramText);
  const enabledEvents = events.filter(e => e.enabled);

  const festivitiesHtml = enabledEvents.map((evt, idx) => {
    const isDarkCard = idx % 2 === 1;
    const cardClass = isDarkCard ? 'fc w' : 'fc';
    const fullDate = formatFullDateDisplay(evt.date);
    return `
    <div class="${cardClass}">
      <svg class="sc2" viewBox="0 0 200 110">
        ${isDarkCard ? `
          <circle cx="85" cy="58" r="26" fill="none" stroke="${theme.accentLight}" stroke-width="5"/>
          <circle cx="115" cy="58" r="26" fill="none" stroke="${theme.accent}" stroke-width="5"/>
          <path class="sp" d="M100 14l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="${theme.accentLight}"/>
          <circle class="sp" cx="30" cy="30" r="3" fill="${theme.accentLight}" style="animation-delay:.6s"/>
          <circle class="sp" cx="172" cy="84" r="3" fill="${theme.accentLight}" style="animation-delay:1.2s"/>
        ` : `
          <rect width="200" height="110" rx="8" fill="${theme.bgDark}"/>
          <path d="M60 100V55l40-25 40 25v45z" fill="#fff" stroke="${theme.accent}" stroke-width="2"/>
          <path d="M92 100V72a8 8 0 0116 0v28z" fill="${theme.primary}"/>
          <rect x="96" y="6" width="8" height="24" fill="${theme.accent}"/>
          <rect x="90" y="12" width="20" height="7" fill="${theme.accent}"/>
          <circle class="sp" cx="40" cy="30" r="3" fill="${theme.accent}"/>
          <circle class="sp" cx="165" cy="40" r="3" fill="${theme.accent}" style="animation-delay:.8s"/>
        `}
      </svg>
      <h3>${escapeHtml(evt.title)}</h3>
      <p class="gold" style="font-weight:500">${escapeHtml(fullDate)}</p>
      <p>${escapeHtml(evt.time)}</p>
      <p>${escapeHtml(evt.venue)}${evt.city ? `, ${escapeHtml(evt.city)}` : ''}</p>
    </div>`;
  }).join('');

  const storyHtml = story.enabled && story.photos.length > 0 ? `
  <section class="pg" id="s5" data-sec-title="Our Story" style="padding-left:0;padding-right:0">
    <h2>${escapeHtml(story.title || 'Our story')}</h2>
    <p class="sub">${escapeHtml(story.subtitle || 'Swipe through our moments')}</p>
    <div class="car" id="c2">
      ${story.photos.map((p, idx) => `
        <div class="pic">
          <img src="${p.url || getNumberedPhotoPlaceholder(idx + 1, theme.primary, theme.accent)}" alt="${escapeHtml(p.alt || p.caption || `Photo ${idx + 1}`)}" loading="lazy">
          ${p.caption ? `<p>${escapeHtml(p.caption)}</p>` : ''}
        </div>
      `).join('')}
    </div>
    <div class="dots" id="d2"></div>
    ${music.enabled && music.url ? `
      <p style="margin-top:22px">
        <a class="btn o" target="_blank" rel="noopener" href="${escapeHtml(music.url)}">🎵 ${escapeHtml(music.title || 'Our song')}</a>
      </p>
    ` : ''}
    ${revealEffect === 'click-scroll' ? `<div class="section-advance"><button class="btn-advance" onclick="stepToNext()">Blessings &amp; Wishes ➔</button></div>` : ''}
  </section>` : '';

  const rsvpWhatsAppUrl = rsvp.enabled && rsvp.phoneNumber ? 
    `https://wa.me/${rsvp.phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(rsvp.message || 'Hi! I would love to attend the wedding.')}` : 
    (rsvp.linkUrl || '#');

  const rawMapUrl = location.mapLinkUrl?.trim() || '';
  const isDirectMapLink = rawMapUrl.startsWith('http');
  const rawMapQuery = location.mapQuery?.trim() || '';
  const isMapQueryUrl = rawMapQuery.startsWith('http');

  const mapLinkTarget = isDirectMapLink 
    ? rawMapUrl 
    : (isMapQueryUrl 
        ? rawMapQuery 
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(rawMapQuery || location.mainVenue + ' ' + (location.mainCity || ''))}`);

  const directionsLinkTarget = isDirectMapLink 
    ? rawMapUrl 
    : (isMapQueryUrl 
        ? rawMapQuery 
        : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(rawMapQuery || location.mainVenue + ' ' + (location.mainCity || ''))}`);

  const secondaryMapTarget = location.secondaryMapQuery?.trim().startsWith('http')
    ? location.secondaryMapQuery.trim()
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.secondaryMapQuery || location.secondaryVenueNote)}`;

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${escapeHtml(couple.groomName)} &amp; ${escapeHtml(couple.brideName)} · Wedding Invitation</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&amp;family=Playfair+Display:ital,wght@0,500;0,700;1,500&amp;display=swap">
<style>
:root{
  --wine:${theme.primary};
  --gold:${theme.accent};
  --gold2:${theme.accentLight};
  --ivory:${theme.bgLight};
  --blush:${theme.bgDark};
  --ink:${theme.ink};
  box-sizing:border-box;
  color-scheme:light;
  padding-top:env(safe-area-inset-top,0px);
  padding-bottom:env(safe-area-inset-bottom,0px)
}
html{scroll-padding-top:env(safe-area-inset-top,0px);height:100%;scrollbar-width:none!important;-ms-overflow-style:none!important}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;scrollbar-width:none!important;-ms-overflow-style:none!important}
*::-webkit-scrollbar, ::-webkit-scrollbar{display:none!important;width:0!important;height:0!important;background:transparent!important}
body{margin:0;background:linear-gradient(180deg,var(--blush),var(--ivory) 30%,var(--ivory) 70%,var(--blush));color:var(--ink);font:400 14px/1.6 Montserrat,system-ui,sans-serif;text-align:center;overflow-x:hidden;scrollbar-width:none!important;-ms-overflow-style:none!important}
body.lock{overflow:hidden;height:100%}
h1,h2,h3,.pf{font-family:'Playfair Display',Georgia,serif;font-weight:500;margin:0;color:${isDarkTheme ? 'var(--gold2)' : 'var(--wine)'}}
.gold{color:var(--gold)}
.cr{width:56px;height:70px;display:block;margin:0 auto}
#ld{position:fixed;inset:0;z-index:50;background:var(--blush);display:flex;align-items:center;justify-content:center;transition:opacity .6s}
#ld.h{opacity:0;pointer-events:none}
#ld i{width:34px;height:34px;border:3px solid var(--gold2);border-top-color:var(--wine);border-radius:50%;animation:sp 1s linear infinite}
@keyframes sp{to{transform:rotate(360deg)}}
#cover{position:fixed;inset:0;z-index:40;background:radial-gradient(circle at 50% 40%,var(--ivory),var(--blush));display:flex;flex-direction:column;align-items:center;justify-content:center;perspective:1100px;overflow:hidden;transition:opacity .8s}
#cover.gone{opacity:0;pointer-events:none}
${renderBackgroundStyleCss(backgroundStyle, theme)}
${renderCoverCss(coverStyle, theme, isDarkTheme)}
${renderRevealEffectCss(revealEffect, theme, isDarkTheme)}
#hint{margin-top:34px;color:${isDarkTheme ? 'var(--gold2)' : 'var(--wine)'};font-size:13px;letter-spacing:.08em;opacity:0;transition:opacity .6s;z-index:2}
#hint.s{opacity:1;animation:pu 1.8s ease-in-out infinite}
body.op #hint{opacity:0;animation:none}
@keyframes pu{50%{transform:translateY(-4px);opacity:.6}}
.pt{position:fixed;top:-20px;z-index:45;width:12px;height:16px;border-radius:70% 0 70% 0;background:var(--gold2);opacity:.85;pointer-events:none;animation:fl linear forwards}
.dec{position:fixed;z-index:0;pointer-events:none;will-change:transform}
.dec.a{top:-50px;left:-60px;transform:scale(1.1)}.dec.b{bottom:-60px;right:-70px;transform:scale(1.2)}
main{position:relative;z-index:1;scrollbar-width:none!important;-ms-overflow-style:none!important}
.pg{min-height:100svh;padding:44px 22px;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;scrollbar-width:none!important;-ms-overflow-style:none!important}
.off *{animation-play-state:paused!important}
#s1{height:100svh;min-height:560px;padding:34px 20px 26px;gap:0}
.med{width:84px;height:84px;border-radius:50%;border:2px solid var(--gold);background:radial-gradient(#fff,var(--ivory));display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 5px var(--ivory),0 0 0 6px var(--gold2)}
.med .cr{width:34px;height:44px}
.ph{width:min(34vw,128px);aspect-ratio:3/4;object-fit:cover;border-radius:999px 999px 8px 8px;border:3px solid var(--gold);margin:10px 0 6px}
.sm{font-size:12px;letter-spacing:.1em;margin:4px 0}
.nm{font-size:clamp(28px,9vw,38px);line-height:1.1}
.amp{font:italic 500 24px 'Playfair Display',serif;color:var(--gold);margin:2px 0}
.par{font-size:12px;color:var(--ink);margin:0 0 4px}
.inv{font-size:12px;max-width:290px;margin-top:8px}
.arr{margin-top:8px;width:20px;height:20px;border-right:2px solid var(--gold);border-bottom:2px solid var(--gold);transform:rotate(45deg);animation:ar 1.6s ease-in-out infinite}
@keyframes ar{50%{transform:rotate(45deg) translate(5px,5px)}}
h2{font-size:30px;margin-bottom:4px}
.sub{font-size:12px;letter-spacing:.08em;margin:0 0 20px}
.rod{width:88%;max-width:340px;height:14px;border-radius:7px;background:linear-gradient(#f6e3a8,var(--gold),#8a6420);box-shadow:0 3px 6px rgba(0,0,0,.2);position:relative}
.rod:before,.rod:after{content:"";position:absolute;top:-3px;width:10px;height:20px;border-radius:5px;background:#8a6420}.rod:before{left:-5px}.rod:after{right:-5px}
.sc{width:80%;max-width:300px;height:0;overflow:hidden;background:linear-gradient(var(--ivory),#fff);border:2px solid var(--gold);border-top:0;transition:height 1.4s cubic-bezier(.2,.8,.2,1);position:relative}
.sc.u{height:250px}
.sc>div{opacity:0;transition:opacity .8s 1s;padding:18px 10px;display:flex;flex-direction:column;align-items:center;gap:2px;height:250px;justify-content:center}
.sc.u>div{opacity:1}
.sc:before,.sc:after{content:"";position:absolute;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#fff,#f4c4cc 40%,#e58fa0 70%,transparent 72%)}
.sc:before{top:-18px;left:-18px}.sc:after{bottom:-18px;right:-18px}
.dt{font:700 56px/1 'Playfair Display',serif;color:var(--wine)}
.roll{width:88%;max-width:340px;position:relative;height:22px;border-radius:11px;background:linear-gradient(#fff,#efe2c8 50%,#cdb98f);box-shadow:0 4px 8px rgba(0,0,0,.2)}
.tas{position:absolute;right:14px;top:14px;width:30px;display:flex;flex-direction:column;align-items:center;touch-action:none;cursor:grab;padding:0 6px 10px}
.tas i{width:2px;height:34px;background:var(--gold)}
.tas b{width:20px;height:36px;border-radius:6px 6px 12px 12px;background:repeating-linear-gradient(90deg,var(--wine) 0 3px,#8a2a3d 3px 6px);border-top:5px solid var(--gold)}
.fg{position:absolute;right:-6px;top:62px;font-size:26px;animation:fg 1.4s ease-in-out infinite;pointer-events:none}
@keyframes fg{50%{transform:translateY(16px)}}
.cf{position:absolute;left:50%;top:50%;width:8px;height:12px;pointer-events:none;animation:cf 1.8s ease-out forwards}
@keyframes cf{to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}
.cd{display:flex;gap:10px;margin:50px 0 16px}
.cd div{width:64px;padding:10px 0;border:1px solid var(--gold);border-radius:8px;background:rgba(255,255,255,.6)}
.cd b{display:block;font:700 24px 'Playfair Display',serif;color:var(--wine)}
.cd span{font-size:10px;letter-spacing:.08em}
.btn{display:inline-block;padding:12px 22px;border-radius:30px;border:1.5px solid var(--gold);background:var(--wine);color:var(--gold2);font:500 13px Montserrat,sans-serif;text-decoration:none;cursor:pointer}
.btn.o{background:transparent;color:var(--wine)}
.btn.green{background:#128c7e;border-color:#25d366;color:#fff}
.car{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;width:100%;padding:10px 11vw 22px;scrollbar-width:none!important;-ms-overflow-style:none!important;overscroll-behavior-x:contain;box-sizing:border-box}
.car::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}
.car>*{flex:0 0 78vw;min-width:78vw;max-width:285px;scroll-snap-align:center;transition:transform .35s ease,opacity .35s ease,box-shadow .35s ease;transform:scale(.92);opacity:.68;box-sizing:border-box}
.car>.on{transform:scale(1);opacity:1;box-shadow:0 14px 34px rgba(0,0,0,${isDarkTheme ? '.45' : '.18'})}
.dots{display:flex;gap:7px;justify-content:center;margin-top:10px}
.dots i{width:7px;height:7px;border-radius:50%;background:var(--gold2);transition:.3s;opacity:.5}
.dots i.on{background:var(--wine);width:20px;border-radius:4px;opacity:1}
.fc{border:1.5px solid var(--gold);border-radius:16px;padding:18px 16px 20px;background:${isDarkTheme ? 'rgba(255,255,255,0.08)' : 'linear-gradient(var(--ivory),#fff)'};backdrop-filter:${isDarkTheme ? 'blur(12px)' : 'none'};box-shadow:0 10px 24px rgba(0,0,0,${isDarkTheme ? '.4' : '.12'});color:${isDarkTheme ? 'var(--gold2)' : 'inherit'}}
.fc.w{background:linear-gradient(160deg,#8a2a3d,var(--wine) 60%,#4f1523);color:var(--gold2)}
.fc.w h3{color:var(--gold2)}.fc.w .gold{color:var(--gold2)}
.fc svg.sc2{width:100%;height:110px;margin-bottom:8px}
.fc h3{font-size:24px;color:${isDarkTheme ? 'var(--gold2)' : 'var(--wine)'}}
.fc p{margin:3px 0}
.fc .row{margin-top:8px;padding-top:8px;border-top:1px solid rgba(185,138,46,.5);font-size:12px}
.tw{animation:tw 2.4s ease-in-out infinite}
@keyframes tw{50%{opacity:.35}}
.sp{animation:sp2 2.2s ease-in-out infinite;transform-origin:center;transform-box:fill-box}
@keyframes sp2{50%{transform:scale(1.4);opacity:.4}}
.pic{padding:8px 8px 14px;background:${isDarkTheme ? 'rgba(255,255,255,0.1)' : '#fff'};border:1.5px solid var(--gold);border-radius:6px;box-shadow:0 10px 24px rgba(0,0,0,${isDarkTheme ? '.35' : '.15'})}
.pic img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:3px;display:block}
.pic p{font:italic 500 16px 'Playfair Display',serif;color:${isDarkTheme ? 'var(--gold2)' : 'var(--wine)'};margin:10px 0 0}
.map{display:block;width:100%;max-width:320px;border:1.5px solid var(--gold);border-radius:16px;background:${isDarkTheme ? 'rgba(255,255,255,0.08)' : '#fff'};overflow:hidden;color:inherit;text-decoration:none;box-shadow:0 10px 24px rgba(0,0,0,${isDarkTheme ? '.35' : '.15'})}
.map svg{width:100%;display:block}
.route{stroke-dasharray:6 6;animation:rt 1.2s linear infinite}
@keyframes rt{to{stroke-dashoffset:-12}}
.pin{animation:pn 1.6s ease-in-out infinite}
@keyframes pn{50%{transform:translateY(-5px)}}
.bt{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:16px}
.loc{margin:14px 0 0;font-size:13px}
.hr{height:1px;width:80px;background:var(--gold);margin:18px auto}
.cl{font:italic 500 18px 'Playfair Display',serif;color:${isDarkTheme ? 'var(--gold2)' : 'var(--wine)'};max-width:280px;margin:14px 0 6px}
#toast{min-height:20px;font-size:12px;color:${isDarkTheme ? 'var(--gold2)' : 'var(--wine)'};margin-top:8px}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition-duration:.01s!important}}

/* Anti-badge protection */
#nl-badge-frame, #nl-hud-frame, iframe[title*="Netlify"], iframe[id*="nl-"], .nl-wrap, #nl-badge {
  display: none !important;
  visibility: hidden !important;
  opacity: 0 !important;
  width: 0 !important;
  height: 0 !important;
  pointer-events: none !important;
}
</style></head>
<body class="lock mode-${revealEffect}">
<div id="nl-badge-frame" style="display:none!important"></div><div id="nl-hud-frame" style="display:none!important"></div>

<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="gg" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="${theme.accentLight}"/>
  <stop offset=".5" stop-color="${theme.accent}"/>
  <stop offset="1" stop-color="#8a6420"/>
</linearGradient>
${symbolSvg}
</defs></svg>

<div id="ld"><i></i></div>
<div id="cover">
 ${renderBackgroundCoverElements(backgroundStyle, theme)}
 ${coverHtml}
 <div id="hint">${escapeHtml(coverHint)}</div>
</div>
${renderAmbientBackgroundElements(backgroundStyle, theme)}

${revealEffect === 'click-scroll' ? `
<nav id="step-dock" class="step-dock" aria-label="Step navigation">
  <button id="btn-prev-step" class="dock-btn" aria-label="Previous">‹ Back</button>
  <span id="dock-count" class="dock-count">1 of 6</span>
  <button id="btn-next-step" class="dock-btn pri" aria-label="Next">Next ➔</button>
</nav>
` : ''}

${revealEffect === 'carousel' ? `
<button id="story-prev" class="story-arrow prev" aria-label="Previous card">‹</button>
<button id="story-next" class="story-arrow next" aria-label="Next card">›</button>
` : ''}

<main>
${revealEffect === 'royal-scroll' ? `<div class="royal-finial top"></div>` : ''}
<section class="pg" id="s1" data-sec-title="Welcome">
 <div class="med rv"><svg class="cr"><use href="#x"/></svg></div>
 ${heroPhoto.enabled && heroPhoto.url ? `<img class="ph rv" src="${heroPhoto.url}" alt="${escapeHtml(couple.groomName)} and ${escapeHtml(couple.brideName)}">` : ''}
 <p class="sm rv">Together with their families</p>
 <h1 class="nm rv rv-d1">${escapeHtml(couple.groomName)}</h1>
 ${couple.showParents && couple.groomParents ? `<p class="par rv rv-d1">${escapeHtml(couple.groomParents)}</p>` : ''}
 <div class="amp rv">&amp;</div>
 <h1 class="nm rv rv-d2">${escapeHtml(couple.brideName)}</h1>
 ${couple.showParents && couple.brideParents ? `<p class="par rv rv-d2">${escapeHtml(couple.brideParents)}</p>` : ''}
 <p class="inv rv rv-d3">${escapeHtml(couple.invitationMessage)}</p>
 <div class="arr"></div>
 ${revealEffect === 'click-scroll' ? `<div class="section-advance"><button class="btn-advance" onclick="goToSection(1)">Save the Date ➔</button></div>` : ''}
</section>

<section class="pg" id="s2" data-sec-title="Save the Date">
 <h2 class="rv">Save the date</h2>
 <p class="sub rv">Pull the tassel to open</p>
 <div class="rod"></div>
 <div class="sc" id="sc"><div>
  <svg class="cr" style="width:30px;height:38px"><use href="#x"/></svg>
  <span class="sm">${escapeHtml(dayName)}</span>
  <span class="dt">${escapeHtml(dayNum)}</span>
  <span class="pf" style="font-size:22px">${escapeHtml(monthYear)}</span>
  <span class="sm">${escapeHtml(mainEvent ? mainEvent.time : '10:30 AM')}</span>
 </div></div>
 <div class="roll"><div class="tas" id="ts"><i></i><b></b></div><div class="fg" id="fg">👆</div></div>
 <div class="cd rv" id="cd">
   <div><b id="d">0</b><span>days</span></div>
   <div><b id="h">0</b><span>hrs</span></div>
   <div><b id="m">0</b><span>min</span></div>
   <div><b id="s">0</b><span>sec</span></div>
 </div>
 <div class="bt rv">
   <a class="btn" target="_blank" rel="noopener" href="${escapeHtml(calUrl)}">📅 Add to calendar</a>
   ${rsvp.enabled ? `<a class="btn green" target="_blank" rel="noopener" href="${escapeHtml(rsvpWhatsAppUrl)}">💬 ${escapeHtml(rsvp.buttonText || 'RSVP via WhatsApp')}</a>` : ''}
 </div>
 ${revealEffect === 'click-scroll' ? `<div class="section-advance"><button class="btn-advance" onclick="goToSection(2)">Wedding Festivities ➔</button></div>` : ''}
</section>

${enabledEvents.length > 0 ? `
<section class="pg" id="s3" data-sec-title="Festivities" style="padding-left:0;padding-right:0">
 <h2 class="rv">Wedding festivities</h2>
 <p class="sub rv">Swipe to see each event</p>
 <div class="car rv" id="c1">
   ${festivitiesHtml}
 </div>
 <div class="dots" id="d1"></div>
 ${revealEffect === 'click-scroll' ? `<div class="section-advance"><button class="btn-advance" onclick="stepToNext()">Venue &amp; Location ➔</button></div>` : ''}
</section>
` : ''}

${location.enabled ? `
<section class="pg" id="s4" data-sec-title="Location">
 <h2 class="rv">${escapeHtml(location.title || 'Location')}</h2>
 <p class="sub rv">${escapeHtml(location.subtitle || 'Tap the map to open Google Maps')}</p>
 <a class="map rv" target="_blank" rel="noopener" href="${escapeHtml(mapLinkTarget)}">
  <svg viewBox="0 0 320 190">
    <rect width="320" height="190" fill="#f3ead8"/>
    <path d="M0 150C60 120 80 170 140 130S240 60 320 40" stroke="#fff" stroke-width="16" fill="none"/>
    <path d="M40 0v190M0 60h320" stroke="#e6d9bd" stroke-width="8"/>
    <path class="route" d="M30 165C80 135 110 150 160 110S240 80 262 62" stroke="var(--wine)" stroke-width="3" fill="none"/>
    <circle cx="30" cy="165" r="6" fill="var(--gold)"/>
    <g class="pin">
      <path d="M262 20a16 16 0 0116 16c0 12-16 30-16 30S246 48 246 36a16 16 0 0116-16z" fill="var(--wine)"/>
      <circle cx="262" cy="36" r="6" fill="var(--gold2)"/>
    </g>
  </svg>
  <div style="padding:12px 14px">
    <b class="pf" style="font-size:17px">${escapeHtml(location.mainVenue)}</b>
    ${location.mainCity ? `<br>${escapeHtml(location.mainCity)}` : ''}
  </div>
 </a>
 <div class="bt rv">
  <a class="btn" target="_blank" rel="noopener" href="${escapeHtml(directionsLinkTarget)}">Get directions</a>
  <button class="btn o" id="cp" data-t="${escapeHtml(location.copyAddressText || location.mainVenue)}">Copy address</button>
 </div>
 ${location.secondaryVenueNote ? `
 <p class="loc">${escapeHtml(location.secondaryVenueNote)} · <a href="${escapeHtml(secondaryMapTarget)}" target="_blank" rel="noopener" style="color:var(--wine);font-weight:600">Open map</a></p>
 ` : ''}
 <div id="toast" role="status"></div>
 ${revealEffect === 'click-scroll' ? `<div class="section-advance"><button class="btn-advance" onclick="stepToNext()">Our Story ➔</button></div>` : ''}
</section>
` : ''}

${storyHtml}

<section class="pg" id="s6" data-sec-title="Blessings" style="min-height:80svh">
 <div class="med rv"><svg class="cr"><use href="#x"/></svg></div>
 <div class="hr"></div>
 <h2 class="rv" style="max-width:280px;font-size:28px">We can’t wait to celebrate with you</h2>
 <p class="cl rv rv-d1">${escapeHtml(couple.familySignoff)}</p>
 <p class="sm gold rv rv-d2">${escapeHtml(couple.groomName)} &amp; ${escapeHtml(couple.brideName)}</p>
</section>
${revealEffect === 'royal-scroll' ? `<div class="royal-finial btm"></div>` : ''}
</main>

<script>
const $=s=>document.querySelector(s),R=(a,b)=>a+Math.random()*(b-a);
let done=false;
function ready(){if(done)return;done=true;$('#ld').classList.add('h');$('#hint').classList.add('s')}
Promise.race([Promise.all([document.fonts?document.fonts.ready:0,new Promise(r=>{document.readyState==='complete'?r():addEventListener('load',r)})]),new Promise(r=>setTimeout(r,3500))]).then(ready);
function petals(n){for(let i=0;i<n;i++){const p=document.createElement('div');p.className='pt';p.style.left=R(0,100)+'vw';p.style.setProperty('--dx',R(-60,60)+'px');p.style.animationDuration=R(4,8)+'s';p.style.animationDelay=R(0,2)+'s';p.style.opacity=R(.5,.9);document.body.appendChild(p);setTimeout(()=>p.remove(),11000)}}
$('#bk').addEventListener('click',()=>{if(document.body.classList.contains('op'))return;document.body.classList.add('op');setTimeout(()=>{$('#cover').classList.add('gone');document.body.classList.remove('lock');petals(22)},1500)});
$('#cover').addEventListener('pointermove',e=>{const x=(e.clientX/innerWidth-.5)*14,y=(e.clientY/innerHeight-.5)*14;document.querySelectorAll('#cover .rose').forEach((r,i)=>r.style.transform=\`translate(\${x*(i+1)}px,\${y*(i+1)}px)\`)});
let tk=false;addEventListener('scroll',()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{const y=scrollY;const da=$('.dec.a'),db=$('.dec.b');if(da)da.style.transform=\`translateY(\${y*.06}px) scale(1.1)\`;if(db)db.style.transform=\`translateY(\${-y*.05}px) scale(1.2)\`;tk=false})},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)),{threshold:0});
document.querySelectorAll('section').forEach(s=>io.observe(s));
const sc=$('#sc'),ts=$('#ts');let sy=null,dy=0;
function unroll(){if(sc.classList.contains('u'))return;sc.classList.add('u');const fg=$('#fg');if(fg)fg.remove();setTimeout(()=>{confetti();petals(14)},1200)}
function confetti(){const cl=['${theme.accent}','${theme.accentLight}','${theme.primary}','#f2b6c2','#fff'];for(let i=0;i<36;i++){const c=document.createElement('i');c.className='cf';const a=R(0,6.28),d=R(80,190);c.style.cssText=\`--x:\${Math.cos(a)*d}px;--y:\${Math.sin(a)*d-40}px;--r:\${R(-540,540)}deg;background:\${cl[i%5]}\`;$('#s2').appendChild(c);setTimeout(()=>c.remove(),2000)}}
if(ts){
  ts.addEventListener('pointerdown',e=>{sy=e.clientY;dy=0;ts.setPointerCapture(e.pointerId)});
  ts.addEventListener('pointermove',e=>{if(sy===null)return;dy=Math.max(0,e.clientY-sy);ts.style.transform=\`translateY(\${Math.min(dy,60)}px)\`});
  const up=()=>{if(sy===null)return;sy=null;ts.style.transform='';unroll()};
  ts.addEventListener('pointerup',up);ts.addEventListener('pointercancel',()=>{sy=null;ts.style.transform=''});
}
const T=new Date('${countdownDateStr}').getTime();
function tick(){let t=Math.max(0,T-Date.now());const f=(id,v)=>{const el=$(id);if(el)el.textContent=v;};f('#d',Math.floor(t/864e5));f('#h',Math.floor(t%864e5/36e5));f('#m',Math.floor(t%36e5/6e4));f('#s',Math.floor(t%6e4/1e3))}
tick();setInterval(()=>{if(!document.hidden)tick()},1000);
function car(c,d){if(!c||!d)return;const k=[...c.children];if(!k.length)return;k.forEach(()=>d.appendChild(document.createElement('i')));
 const set=()=>{const w=k[0].offsetWidth+14;const i=Math.min(k.length-1,Math.max(0,Math.round(c.scrollLeft/w)));k.forEach((e,j)=>e.classList.toggle('on',j===i));[...d.children].forEach((e,j)=>e.classList.toggle('on',j===i))};
 c.addEventListener('scroll',()=>requestAnimationFrame(set),{passive:true});set()}
car($('#c1'),$('#d1'));car($('#c2'),$('#d2'));
const cpBtn=$('#cp');
if(cpBtn){
  cpBtn.addEventListener('click',async()=>{const t=cpBtn.dataset.t,o=$('#toast');let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){try{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();ok=document.execCommand('copy');a.remove()}catch(e2){}}if(o){o.textContent=ok?'Address copied!':'Could not copy: '+t;setTimeout(()=>o.textContent='',3000)}});
}

// Scroll Progress Tracker
const pBar=$('#prog-bar');
if(pBar){
  addEventListener('scroll',()=>{
    const max=document.documentElement.scrollHeight-innerHeight;
    if(max>0)pBar.style.width=Math.min(100,Math.max(0,(scrollY/max)*100))+'%';
  },{passive:true});
}

// Reveal Cascade Animations
const rvs=document.querySelectorAll('.rv');
if(rvs.length){
  const rvIo=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting)e.target.classList.add('in');
  }),{threshold:0.12});
  rvs.forEach(r=>rvIo.observe(r));
}

// Step Dock & Click-Scroll Navigation
const sections=[...document.querySelectorAll('main > section.pg')];
const dockCount=$('#dock-count');
const btnPrev=$('#btn-prev-step');
const btnNext=$('#btn-next-step');
let curSec=0;

function updateDock(idx){
  curSec=Math.max(0,Math.min(sections.length-1,idx));
  if(dockCount)dockCount.textContent=(curSec+1)+' of '+sections.length;
  if(btnPrev)btnPrev.style.opacity=curSec===0?'0.35':'1';
  if(btnNext)btnNext.textContent=curSec===sections.length-1?'Finish ✦':'Next ➔';
}

function goToSection(idx){
  if(idx>=0&&idx<sections.length){
    sections[idx].scrollIntoView({behavior:'smooth',block:'start'});
    updateDock(idx);
  }
}
window.goToSection=goToSection;
window.stepToNext=()=>goToSection(curSec+1);

if(sections.length){
  if(btnPrev)btnPrev.addEventListener('click',()=>goToSection(curSec-1));
  if(btnNext)btnNext.addEventListener('click',()=>goToSection(curSec+1));
  const sObs=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){
      const i=sections.indexOf(e.target);
      if(i!==-1)updateDock(i);
    }
  }),{threshold:0.4});
  sections.forEach(s=>sObs.observe(s));
}

// Story Carousel Mode (Swipe Cards with Peek-Ahead)
const storyPrev=$('#story-prev');
const storyNext=$('#story-next');
const mainEl=$('main');

if(document.body.classList.contains('mode-carousel')&&sections.length){
  let curSlide=0;
  function updateStory(idx){
    curSlide=Math.max(0,Math.min(sections.length-1,idx));
    sections.forEach((sec,i)=>{
      sec.classList.toggle('on',i===curSlide);
    });
    if(storyPrev)storyPrev.style.opacity=curSlide===0?'0.2':'0.9';
    if(storyNext)storyNext.style.opacity=curSlide===sections.length-1?'0.2':'0.9';
  }
  function goToSlide(idx){
    if(idx>=0&&idx<sections.length){
      sections[idx].scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});
      updateStory(idx);
    }
  }
  if(storyPrev)storyPrev.addEventListener('click',()=>goToSlide(curSlide-1));
  if(storyNext)storyNext.addEventListener('click',()=>goToSlide(curSlide+1));
  if(mainEl){
    mainEl.addEventListener('scroll',()=>{
      const w=sections[0]?.offsetWidth||(innerWidth*0.82);
      const idx=Math.min(sections.length-1,Math.max(0,Math.round(mainEl.scrollLeft/(w+14))));
      updateStory(idx);
    },{passive:true});
    updateStory(0);
  }
  addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowDown')goToSlide(curSlide+1);
    if(e.key==='ArrowLeft'||e.key==='ArrowUp')goToSlide(curSlide-1);
  });
}
</script>
</body></html>`;
}
