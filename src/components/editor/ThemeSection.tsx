import React, { useState } from 'react';
import { BackgroundStyle, CoverStyle, InvitationData, RevealEffect, SymbolType } from '@/types/invitation';
import { THEME_PRESETS } from '@/data/themes';
import { Sparkles } from 'lucide-react';

interface Props {
  data: InvitationData;
  onChange: (updated: Partial<InvitationData>) => void;
}

interface EmblemOption {
  type: SymbolType;
  label: string;
  category: 'universal' | 'hindu' | 'christian' | 'islamic' | 'sikh';
  categoryLabel: string;
  desc: string;
  previewSvg: React.ReactNode;
}

export const ThemeSection: React.FC<Props> = ({ data, onChange }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [themeFilter, setThemeFilter] = useState<'all' | 'dark' | 'light'>('all');

  const EMBLEMS: EmblemOption[] = [
    // Universal & Romantic
    {
      type: 'monogram',
      label: 'Couple Monogram',
      category: 'universal',
      categoryLabel: 'Universal & Modern',
      desc: 'Personalized initials in a double gold circle',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <circle cx="30" cy="30" r="26" fill="none" stroke="#b98a2e" stroke-width="2"/>
          <circle cx="30" cy="30" r="23" fill="none" stroke="#b98a2e" stroke-width="0.8" stroke-dasharray="3,2"/>
          <text x="30" y="37" text-anchor="middle" font-family="'Playfair Display', serif" font-size="14" font-weight="bold" fill="#b98a2e">
            {data.symbol.monogramText || 'K&K'}
          </text>
        </svg>
      ),
    },
    {
      type: 'rings',
      label: 'Wedding Rings',
      category: 'universal',
      categoryLabel: 'Universal & Modern',
      desc: 'Interlocking bands with diamond sparkle',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <circle cx="23" cy="34" r="14" fill="none" stroke="#b98a2e" stroke-width="3"/>
          <circle cx="37" cy="34" r="14" fill="none" stroke="#b98a2e" stroke-width="3"/>
          <path d="M30 16l2.5 4 4 1.5-4 1.5-2.5 4-2.5-4-4-1.5 4-1.5z" fill="#b98a2e"/>
        </svg>
      ),
    },
    {
      type: 'infinity-heart',
      label: 'Infinity Heart',
      category: 'universal',
      categoryLabel: 'Universal & Modern',
      desc: 'Eternal love symbol looping into a heart',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M30 46C23 39 16 32 16 24a8 8 0 0114-3 8 8 0 0114 3c0 8-7 15-14 22z" fill="none" stroke="#b98a2e" stroke-width="2.5"/>
        </svg>
      ),
    },
    {
      type: 'royal-crest',
      label: 'Royal Crest',
      category: 'universal',
      categoryLabel: 'Universal & Modern',
      desc: 'Heritage tiara with gold laurel leaf wreath',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M30 14l4 7 8-2-3 8 8 2-6 5 2 8-7-4-6 6-6-6-7 4 2-8-6-5 8-2-3-8 8 2z" fill="#b98a2e"/>
        </svg>
      ),
    },
    {
      type: 'star',
      label: 'Minimal Star',
      category: 'universal',
      categoryLabel: 'Universal & Modern',
      desc: 'Clean 8-point geometric star',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M30 14l3.5 12.5 12.5 3.5-12.5 3.5-3.5 12.5-3.5-12.5-12.5-3.5 12.5-3.5z" fill="#b98a2e"/>
        </svg>
      ),
    },

    // Hindu & Vedic
    {
      type: 'ganesha',
      label: 'Lord Ganesha',
      category: 'hindu',
      categoryLabel: 'Hindu & Vedic',
      desc: 'Vighnaharta — Remover of obstacles & auspicious beginning',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M24 16l6-8 6 8-2 2-4-1-4 1z" fill="#b98a2e"/>
          <path d="M28 19h4v5h-4z" fill="#b98a2e"/>
          <path d="M18 22c-5 3-5 10 0 13 2-2 4-5 4-8s-2-4-4-5z" fill="#b98a2e"/>
          <path d="M42 22c5 3 5 10 0 13-2-2-4-5-4-8s2-4 4-5z" fill="#b98a2e"/>
          <path d="M26 24c3 5 2 12 5 15 3 3 7 3 8 1s-1-4-3-4-3 1-3-1-2-6-2-10h-5z" fill="#b98a2e"/>
          <circle cx="39" cy="37" r="2.5" fill="#b98a2e"/>
        </svg>
      ),
    },
    {
      type: 'om',
      label: 'Sacred Om (ॐ)',
      category: 'hindu',
      categoryLabel: 'Hindu & Vedic',
      desc: 'The primordial sacred sound of divine blessing',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <circle cx="30" cy="30" r="25" fill="none" stroke="#b98a2e" stroke-width="1.5"/>
          <text x="30" y="40" text-anchor="middle" font-family="'Devanagari MT', sans-serif" font-size="28" font-weight="bold" fill="#b98a2e">ॐ</text>
        </svg>
      ),
    },
    {
      type: 'kalash',
      label: 'Mangal Kalash',
      category: 'hindu',
      categoryLabel: 'Hindu & Vedic',
      desc: 'Holy pot with coconut & mango leaves, symbol of prosperity',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M30 12c-3 4-5 8-5 11h10c0-3-2-7-5-11z" fill="#b98a2e"/>
          <path d="M25 23C19 20 15 22 13 26c5 1 10-1 12-3z" fill="#b98a2e"/>
          <path d="M35 23c6-3 10-1 12 3-5 1-10-1-12-3z" fill="#b98a2e"/>
          <rect x="23" y="23" width="14" height="3" rx="1.5" fill="#b98a2e"/>
          <path d="M23 26c-6 2-8 13-2 19 3 3 15 3 18 0 6-6 4-17-2-19h-14z" fill="#b98a2e"/>
          <rect x="24" y="45" width="12" height="2.5" rx="1" fill="#b98a2e"/>
        </svg>
      ),
    },
    {
      type: 'peacock',
      label: 'Royal Peacock',
      category: 'hindu',
      categoryLabel: 'Hindu & Vedic',
      desc: 'Mayur emblem — regal elegance, beauty & romance',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <circle cx="26" cy="18" r="3.5" fill="#b98a2e"/>
          <path d="M26 15v-4M24 15l-2-3M28 15l2-3" stroke="#b98a2e" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M26 21c-1 6 4 10 6 14 1 5-2 9-6 11" stroke="#b98a2e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          <path d="M32 27c6-3 14-1 15 5s-6 7-12 3" fill="none" stroke="#b98a2e" stroke-width="1.5"/>
          <circle cx="42" cy="30" r="2.5" fill="#b98a2e"/>
          <path d="M30 35c8-1 15 2 15 9-2 4-7 5-14 1" fill="none" stroke="#b98a2e" stroke-width="1.5"/>
          <circle cx="40" cy="41" r="2.5" fill="#b98a2e"/>
        </svg>
      ),
    },
    {
      type: 'lotus',
      label: 'Sacred Lotus',
      category: 'hindu',
      categoryLabel: 'Hindu & Vedic',
      desc: 'Padma bloom — purity, auspicious grace & devotion',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M30 18c-4 7-5 15 0 22 5-7 4-15 0-22z" fill="#b98a2e"/>
          <path d="M28 23c-7 5-10 12-7 17 5 0 8-5 8-10" fill="#b98a2e" opacity="0.9"/>
          <path d="M32 23c7 5 10 12 7 17-5 0-8-5-8-10" fill="#b98a2e" opacity="0.9"/>
          <path d="M23 29c-8 4-11 9-8 13 5 1 9-3 10-7" fill="#b98a2e" opacity="0.75"/>
          <path d="M37 29c8 4 11 9 8 13-5 1-9-3-10-7" fill="#b98a2e" opacity="0.75"/>
          <path d="M16 43c10 4 18 4 28 0-3-2-11-3-14-1s-11-1-14 1z" fill="#b98a2e"/>
        </svg>
      ),
    },

    // Christian & Spiritual (15 Options)
    {
      type: 'cross',
      label: 'Classic Latin Cross (✝)',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Traditional Latin cross with beveled gold contour',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M26 8h8v14h14v8H34v22h-8V30H12v-8h14z" fill="#b98a2e" stroke="#8a6420" strokeWidth="0.75"/>
        </svg>
      ),
    },
    {
      type: 'celtic-cross',
      label: 'Celtic Cross',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Irish high cross with the sacred ring of eternity',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <circle cx="30" cy="24" r="13" fill="none" stroke="#b98a2e" strokeWidth="2"/>
          <circle cx="30" cy="24" r="10" fill="none" stroke="#b98a2e" strokeWidth="0.75" strokeDasharray="2,2"/>
          <path d="M27 8h6v12h12v6H33v26h-6V26H15v-6h12z" fill="#b98a2e"/>
          <circle cx="30" cy="24" r="2.5" fill="#fff"/>
        </svg>
      ),
    },
    {
      type: 'st-thomas-cross',
      label: 'St. Thomas / Mar Thoma Cross',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Indian Christian cross on sacred lotus with descending Holy Spirit dove',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M30 6l-2.5 3.5 2 1v3h1v-3l2-1z" fill="#b98a2e"/>
          <path d="M28 13h4v14h13v4H32v15h-4V31H15v-4h13z" fill="#b98a2e"/>
          <circle cx="30" cy="13" r="2" fill="#b98a2e"/>
          <circle cx="45" cy="29" r="2" fill="#b98a2e"/>
          <circle cx="15" cy="29" r="2" fill="#b98a2e"/>
          <path d="M19 46c4-4 7-6 11-6s7 2 11 6c-3 2-7 3-11 3s-8-1-11-3z" fill="#b98a2e"/>
          <path d="M15 50c5-3 9-4 15-4s10 1 15 4c-4 2-9 3-15 3s-11-1-15-3z" fill="#b98a2e" opacity="0.8"/>
        </svg>
      ),
    },
    {
      type: 'jerusalem-cross',
      label: 'Jerusalem Five-Fold Cross',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Central potent cross with four corner crosses symbolizing worldwide faith',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M27 10h6v36h-6zM11 25h38v6H11z" fill="#b98a2e"/>
          <rect x="23" y="10" width="14" height="3" fill="#b98a2e"/>
          <rect x="23" y="43" width="14" height="3" fill="#b98a2e"/>
          <rect x="11" y="21" width="3" height="14" fill="#b98a2e"/>
          <rect x="46" y="21" width="3" height="14" fill="#b98a2e"/>
          <path d="M16 14h2v6h-2zM14 16h6v2h-6z" fill="#b98a2e"/>
          <path d="M42 14h2v6h-2zM40 16h6v2h-6z" fill="#b98a2e"/>
          <path d="M16 36h2v6h-2zM14 38h6v2h-6z" fill="#b98a2e"/>
          <path d="M42 36h2v6h-2zM40 38h6v2h-6z" fill="#b98a2e"/>
        </svg>
      ),
    },
    {
      type: 'chi-rho',
      label: 'Chi-Rho Monogram (☧)',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Ancient Christogram of Christ the King with Alpha & Omega',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <circle cx="30" cy="30" r="26" fill="none" stroke="#b98a2e" strokeWidth="1.5"/>
          <path d="M28 10h4v40h-4z" fill="#b98a2e"/>
          <path d="M31 10h7c4 0 7 3 7 7s-3 7-7 7h-7v-3h7c2.5 0 4-1.8 4-4s-1.5-4-4-4h-7z" fill="#b98a2e"/>
          <line x1="17" y1="18" x2="43" y2="44" stroke="#b98a2e" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="43" y1="18" x2="17" y2="44" stroke="#b98a2e" strokeWidth="2.5" strokeLinecap="round"/>
          <text x="15" y="33" fontFamily="serif" fontSize="8" fontWeight="bold" fill="#b98a2e" textAnchor="middle">Α</text>
          <text x="45" y="33" fontFamily="serif" fontSize="8" fontWeight="bold" fill="#b98a2e" textAnchor="middle">Ω</text>
        </svg>
      ),
    },
    {
      type: 'cross-rings',
      label: 'Cross & Wedding Rings',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Holy Matrimony — wedding bands united at the foot of the Cross',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M28 8h4v15h13v4H32v25h-4V27H15v-4h13z" fill="#b98a2e"/>
          <circle cx="23" cy="40" r="9.5" fill="none" stroke="#b98a2e" strokeWidth="2.5"/>
          <circle cx="37" cy="40" r="9.5" fill="none" stroke="#b98a2e" strokeWidth="2.5"/>
          <path d="M30 33l1.5 2 2 1-2 1-1.5 2-1.5-2-2-1 2-1z" fill="#b98a2e"/>
        </svg>
      ),
    },
    {
      type: 'cross-wreath',
      label: 'Cross & Laurel Wreath',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Cross encircled by olive and laurel branches of everlasting peace',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M27 12h6v12h12v5H33v21h-6V29H15v-5h12z" fill="#b98a2e"/>
          <path d="M30 50C18 47 14 36 15 23c1-5 4-9 8-11" fill="none" stroke="#b98a2e" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M30 50C42 47 46 36 45 23c-1-5-4-9-8-11" fill="none" stroke="#b98a2e" strokeWidth="1.8" strokeLinecap="round"/>
          <circle cx="16" cy="38" r="2" fill="#b98a2e"/>
          <circle cx="15" cy="30" r="2" fill="#b98a2e"/>
          <circle cx="17" cy="22" r="2" fill="#b98a2e"/>
          <circle cx="44" cy="38" r="2" fill="#b98a2e"/>
          <circle cx="45" cy="30" r="2" fill="#b98a2e"/>
          <circle cx="43" cy="22" r="2" fill="#b98a2e"/>
          <circle cx="30" cy="50" r="2" fill="#b98a2e"/>
        </svg>
      ),
    },
    {
      type: 'cross-crown',
      label: 'Cross & Crown of Glory',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Heavenly Crown of Life atop the Cross of Christ',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M30 16v-6M30 46v6M14 30H8M52 30h-6M17 17l-4-4M43 17l4-4M17 43l-4 4M43 43l4 4" stroke="#b98a2e" strokeWidth="1" strokeLinecap="round" opacity="0.6"/>
          <path d="M27 12h6v14h13v5H33v21h-6V31H14v-5h13z" fill="#b98a2e"/>
          <path d="M20 12l3-6 7 3.5 7-3.5 3 6-2.5 1.5-7.5-1-7.5 1z" fill="#b98a2e"/>
          <circle cx="20" cy="6" r="1.2" fill="#fff"/>
          <circle cx="30" cy="9.5" r="1.2" fill="#fff"/>
          <circle cx="40" cy="6" r="1.2" fill="#fff"/>
        </svg>
      ),
    },
    {
      type: 'dove',
      label: 'Holy Spirit Dove',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Dove of peace in flight carrying an olive sprig',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M42 16c-3 1-6 4-8 5-4-5-8-7-14-5 3 2 5 6 5 9-3-1-7 0-9 3 2 0 6 0 8 1-4 3-6 7-5 11 3-2 6-5 7-8 1 4 3 8 7 8-1-2-2-6-1-8 4 1 7 3 9 7 0-3-2-7-4-9 5-2 9-5 11-9-2 1-3 1-5 1 2-2 3-6 3-8z" fill="#b98a2e"/>
          <path d="M14 26c-2 2-3 2-6 2 2 2 4 2 6 1" stroke="#b98a2e" strokeWidth="1.5" fill="none"/>
        </svg>
      ),
    },
    {
      type: 'trinity-knot',
      label: 'Trinity Knot (Triquetra)',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Three-strand cord of marriage (Ecclesiastes 4:12) & Holy Trinity',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <circle cx="30" cy="32" r="12" fill="none" stroke="#b98a2e" strokeWidth="2"/>
          <path d="M30 12c4 9 13 13 16 22-8 0-16-5-16-22z" fill="#b98a2e" opacity="0.85"/>
          <path d="M14 34c9-4 17 0 22 8-5 6-13 5-22-8z" fill="#b98a2e" opacity="0.85"/>
          <path d="M46 34c-9-4-17 0-22 8 5 6 13 5 22-8z" fill="#b98a2e" opacity="0.85"/>
          <circle cx="30" cy="32" r="2.5" fill="#fff"/>
        </svg>
      ),
    },
    {
      type: 'open-bible',
      label: 'Holy Bible & Radiant Cross',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Open sacred scriptures with radiant golden cross and divine light',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M30 6v5M23 8l2 4M37 8l-2 4" stroke="#b98a2e" strokeWidth="1" strokeLinecap="round"/>
          <path d="M28 8h4v13h-4zM23 12h14v3H23z" fill="#b98a2e"/>
          <path d="M30 32c-7-3-14-3-19 1v14c5-3 12-3 19 0z" fill="#b98a2e"/>
          <path d="M30 32c7-3 14-3 19 1v14c-5-3-12-3-19 0z" fill="#b98a2e"/>
          <line x1="14" y1="37" x2="27" y2="35" stroke="#fff" strokeWidth="0.8"/>
          <line x1="14" y1="41" x2="27" y2="39" stroke="#fff" strokeWidth="0.8"/>
          <line x1="33" y1="35" x2="46" y2="37" stroke="#fff" strokeWidth="0.8"/>
          <line x1="33" y1="39" x2="46" y2="41" stroke="#fff" strokeWidth="0.8"/>
        </svg>
      ),
    },
    {
      type: 'anchor-cross',
      label: 'Anchor of Faith & Hope',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Anchor for the soul (Hebrews 6:19) — steadfast love and faith',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <circle cx="30" cy="12" r="4.5" fill="none" stroke="#b98a2e" strokeWidth="2"/>
          <rect x="19" y="19" width="22" height="3" rx="1.5" fill="#b98a2e"/>
          <rect x="28" y="15" width="4" height="28" rx="1.5" fill="#b98a2e"/>
          <path d="M14 32c2 11 8 16 16 16s14-5 16-16" fill="none" stroke="#b98a2e" strokeWidth="3" strokeLinecap="round"/>
          <path d="M11 32l4-1 1 4zM49 32l-4-1-1 4z" fill="#b98a2e"/>
        </svg>
      ),
    },
    {
      type: 'trefoil-cross',
      label: 'Budded Apostles Cross',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Ornate cross with three trefoil buds representing the Holy Trinity',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M28 12h4v30h-4zM16 25h28v4H16z" fill="#b98a2e"/>
          <circle cx="30" cy="9" r="2.5" fill="#b98a2e"/>
          <circle cx="26" cy="12" r="2" fill="#b98a2e"/>
          <circle cx="34" cy="12" r="2" fill="#b98a2e"/>
          <circle cx="12" cy="27" r="2.5" fill="#b98a2e"/>
          <circle cx="15" cy="23" r="2" fill="#b98a2e"/>
          <circle cx="15" cy="31" r="2" fill="#b98a2e"/>
          <circle cx="48" cy="27" r="2.5" fill="#b98a2e"/>
          <circle cx="45" cy="23" r="2" fill="#b98a2e"/>
          <circle cx="45" cy="31" r="2" fill="#b98a2e"/>
          <circle cx="30" cy="45" r="2.5" fill="#b98a2e"/>
          <circle cx="26" cy="42" r="2" fill="#b98a2e"/>
          <circle cx="34" cy="42" r="2" fill="#b98a2e"/>
          <circle cx="30" cy="27" r="2" fill="#fff"/>
        </svg>
      ),
    },
    {
      type: 'sacred-heart',
      label: 'Sacred Heart & Flame',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Radiant heart and cross representing boundless divine love',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M29 6h2v5h-2zM26 8h8v1.5h-8z" fill="#b98a2e"/>
          <path d="M26 18c0-4 4-7 4-10 2 3 4 5 4 10s-4 3-8 0z" fill="#b98a2e"/>
          <path d="M30 48C21 41 14 34 14 25a7.5 7.5 0 0114-3 7.5 7.5 0 0114 3c0 9-7 16-12 23z" fill="#b98a2e"/>
          <path d="M16 28c8 3 18 3 26 0" fill="none" stroke="#fff" strokeWidth="1.5"/>
        </svg>
      ),
    },
    {
      type: 'wedding-bells-cross',
      label: 'Church Bells with Cross',
      category: 'christian',
      categoryLabel: 'Christian Tradition',
      desc: 'Joyful cathedral wedding bells ringing in blessing under the Cross',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M28 6h4v10h-4zM24 9h12v2.5H24z" fill="#b98a2e"/>
          <circle cx="30" cy="18" r="2" fill="#b98a2e"/>
          <path d="M28 18c-3-2-6 0-5 2.5s4 0 5-2.5zM32 18c3-2 6 0 5 2.5s-4 0-5-2.5z" fill="#b98a2e"/>
          <path d="M23 21c-4 0-6 4-7 10h14c-1-6-3-10-7-10z" fill="#b98a2e"/>
          <circle cx="23" cy="32" r="1.5" fill="#b98a2e"/>
          <path d="M37 23c-4 0-6 4-7 10h14c-1-6-3-10-7-10z" fill="#b98a2e"/>
          <circle cx="37" cy="34" r="1.5" fill="#b98a2e"/>
        </svg>
      ),
    },

    // Islamic / Nikah
    {
      type: 'crescent',
      label: 'Crescent & Star',
      category: 'islamic',
      categoryLabel: 'Islamic & Nikah',
      desc: 'Crescent moon cradling a sparkling star',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M33 16c-10 2-16 11-14 20s10 16 19 14c-9-3-14-12-11-20 2-6 7-11 6-14z" fill="#b98a2e"/>
          <path d="M37 27l1.5 3 3.5 1-2.5 2.5 1 3.5-3.5-1.5-3.5 1.5 1-3.5-2.5-2.5 3.5-1z" fill="#b98a2e"/>
        </svg>
      ),
    },
    {
      type: 'islamic-star',
      label: '8-Point Star (Rub el Hizb)',
      category: 'islamic',
      categoryLabel: 'Islamic & Nikah',
      desc: 'Islamic geometric harmony & infinite unity',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <rect x="18" y="18" width="24" height="24" fill="none" stroke="#b98a2e" stroke-width="2" rx="2"/>
          <rect x="18" y="18" width="24" height="24" fill="none" stroke="#b98a2e" stroke-width="2" rx="2" transform="rotate(45 30 30)"/>
          <circle cx="30" cy="30" r="5" fill="#b98a2e"/>
        </svg>
      ),
    },

    // Sikh (Anand Karaj)
    {
      type: 'ik-onkar',
      label: 'Ik Onkar (ੴ)',
      category: 'sikh',
      categoryLabel: 'Sikh (Anand Karaj)',
      desc: 'One Supreme Creator — centerpiece of Sikh weddings',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <circle cx="30" cy="30" r="25" fill="none" stroke="#b98a2e" stroke-width="1.5"/>
          <text x="28" y="41" text-anchor="middle" font-family="'Gurmukhi MN', sans-serif" font-size="28" font-weight="bold" fill="#b98a2e">ੴ</text>
        </svg>
      ),
    },
    {
      type: 'khanda',
      label: 'Sacred Khanda',
      category: 'sikh',
      categoryLabel: 'Sikh (Anand Karaj)',
      desc: 'Double-edged sword, chakkar & kirpans of spiritual grace',
      previewSvg: (
        <svg viewBox="0 0 60 60" className="w-8 h-8 mx-auto">
          <path d="M29 10h2v30h-2z" fill="#b98a2e"/>
          <path d="M30 6l3.5 7h-7z" fill="#b98a2e"/>
          <circle cx="30" cy="28" r="10" fill="none" stroke="#b98a2e" stroke-width="2.5"/>
          <path d="M16 43c0-11 6-20 11-21-2 5-2 11 0 17-3 2-7 3-11 4z" fill="#b98a2e"/>
          <path d="M44 43c0-11-6-20-11-21 2 5 2 11 0 17 3 2 7 3 11 4z" fill="#b98a2e"/>
          <path d="M25 44h10v3H25z" fill="#b98a2e"/>
        </svg>
      ),
    },
  ];

  const BACKGROUND_STYLES: { id: BackgroundStyle; label: string; desc: string; icon: string }[] = [
    {
      id: 'silk-orbs',
      label: 'Floating Silk Orbs',
      desc: 'Soft 3D spheres color-matched to your palette',
      icon: '🫧',
    },
    {
      id: 'sparkle-stars',
      label: 'Golden Stars & Stardust',
      desc: 'Twinkling celestial stars and fairy dust glow',
      icon: '✨',
    },
    {
      id: 'rose-petals',
      label: 'Drifting Rose Petals',
      desc: 'Romantic flower petals gently drifting in air',
      icon: '🌸',
    },
    {
      id: 'royal-mandala',
      label: 'Royal Mandala & Lace',
      desc: 'Regal filigree watermark lace in the background',
      icon: '⚜️',
    },
    {
      id: 'gold-confetti',
      label: 'Festive Gold Confetti',
      desc: 'Shimmering metallic gold celebration flakes',
      icon: '🎊',
    },
    {
      id: 'clean-minimal',
      label: 'Clean Minimalist Silk',
      desc: 'Pure, silky editorial gradient with zero bubbles',
      icon: '🕊️',
    },
    {
      id: 'royal-diyas',
      label: 'Royal Diyas & Lamps',
      desc: 'Warm golden oil lamps with flickering holy flames',
      icon: '🪔',
    },
    {
      id: 'eucalyptus-leaves',
      label: 'Botanical Eucalyptus & Olive',
      desc: 'Lush drifting green botanical leaves & twigs',
      icon: '🌿',
    },
    {
      id: 'crystal-bokeh',
      label: 'Diamond Prism & Bokeh',
      desc: 'Sparkling diamond light leaks & prismatic glow',
      icon: '💎',
    },
    {
      id: 'royal-fireworks',
      label: 'Celebratory Fireworks',
      desc: 'Midnight bursts of golden sparkling fireworks',
      icon: '🎆',
    },
    {
      id: 'sky-lanterns',
      label: 'Floating Sky Lanterns',
      desc: 'Warm glowing lanterns ascending into the night sky',
      icon: '🏮',
    },
    {
      id: 'golden-butterflies',
      label: 'Golden Butterflies',
      desc: 'Graceful gilded butterflies fluttering softly',
      icon: '🦋',
    },
  ];

  const CATEGORIES = [
    { id: 'all', label: `All Emblems (${EMBLEMS.length})` },
    { id: 'universal', label: 'Universal & Modern' },
    { id: 'hindu', label: 'Hindu & Vedic' },
    { id: 'christian', label: 'Christian' },
    { id: 'islamic', label: 'Islamic / Nikah' },
    { id: 'sikh', label: 'Sikh (Anand Karaj)' },
  ];

  const filteredEmblems = selectedCategory === 'all'
    ? EMBLEMS
    : EMBLEMS.filter(e => e.category === selectedCategory);

  const filteredThemes = themeFilter === 'all'
    ? THEME_PRESETS
    : THEME_PRESETS.filter(t => t.category === themeFilter);

  const REVEAL_EFFECTS: {
    id: RevealEffect;
    title: string;
    badge: string;
    icon: string;
    desc: string;
  }[] = [
    {
      id: 'scroll-reveal',
      title: 'Scrolling Reveal (Cascading Unfurl)',
      badge: 'Whole Revealing Effect',
      icon: '📜',
      desc: 'Continuous fluid scroll with staggered reveals & golden reading progress bar.',
    },
    {
      id: 'click-scroll',
      title: 'Click Scroll (Guided Step-by-Step)',
      badge: 'Click to Advance',
      icon: '👆',
      desc: 'After opening the book, tap "Next" or swipe with floating dock & progress dots.',
    },
    {
      id: 'carousel',
      title: 'Full-Screen Story Carousel',
      badge: 'Swipe Cards',
      icon: '📱',
      desc: 'Instagram/Snapchat-style horizontal story cards with swipe gestures & top story bars.',
    },
    {
      id: 'royal-scroll',
      title: 'Royal Unrolling Parchment',
      badge: 'Royal Decree',
      icon: '👑',
      desc: 'Authentic royal decree presentation with carved golden wooden rods & borders.',
    },
    {
      id: 'book-flip',
      title: '3D Book Page Flip',
      badge: 'Album Feel',
      icon: '📖',
      desc: '3D album feel with page fold shadow and page-turning animations.',
    },
  ];

  const COVER_STYLES: {
    id: CoverStyle;
    title: string;
    icon: string;
    desc: string;
  }[] = [
    {
      id: 'classic-book',
      title: '3D Royal Hardcover Book',
      icon: '📕',
      desc: 'Classic opening with 3D rotating cover, page deck, and gold embossing',
    },
    {
      id: 'royal-envelope',
      title: 'Royal Wax-Sealed Envelope',
      icon: '✉️',
      desc: 'Wax seal monogram stamp cracks open as the wedding card slides up',
    },
    {
      id: 'gatefold-doors',
      title: 'Palace Gatefold Doors',
      icon: '🏛️',
      desc: 'Grand golden palace double doors swing open with an ambient royal glow',
    },
    {
      id: 'royal-scroll',
      title: 'Imperial Royal Scroll',
      icon: '📜',
      desc: 'Rolled royal decree with silk ribbon that unties and unfurls outward',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
        <Sparkles className="w-5 h-5 text-amber-600" />
        <div>
          <h3 className="font-semibold text-gray-900 text-base">Theme, Visuals &amp; Presentation Effects</h3>
          <span className="text-xs text-gray-500 font-normal">Choose interaction effects, opening styles, colors and emblems</span>
        </div>
      </div>

      {/* 1. Presentation & Reveal Effects */}
      <div className="bg-gradient-to-r from-amber-50/70 to-orange-50/70 p-4 rounded-xl border border-amber-200 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-700" />
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-950">
              Interaction &amp; Reveal Effect
            </label>
          </div>
          <span className="text-[11px] font-semibold text-amber-800 bg-amber-100/90 px-2.5 py-0.5 rounded-full border border-amber-300">
            After Opening Book / Cover
          </span>
        </div>

        <p className="text-xs text-amber-900">
          Choose how guests experience and move through your wedding invitation:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {REVEAL_EFFECTS.map((eff) => {
            const isSelected = (data.revealEffect || 'scroll-reveal') === eff.id;
            return (
              <button
                key={eff.id}
                type="button"
                onClick={() => onChange({ revealEffect: eff.id })}
                className={`p-3 rounded-xl border text-left transition flex flex-col justify-between gap-1.5 ${
                  isSelected
                    ? 'border-amber-600 bg-white ring-2 ring-amber-500/30 shadow-sm'
                    : 'border-amber-200/80 hover:border-amber-300 bg-white/70'
                }`}
              >
                <div className="flex items-start justify-between w-full">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{eff.icon}</span>
                    <div>
                      <div className="font-semibold text-xs text-gray-900 leading-tight">
                        {eff.title}
                      </div>
                      <span className="inline-block mt-0.5 px-1.5 py-0.2 text-[9px] font-bold rounded bg-amber-100 text-amber-800 uppercase tracking-wider">
                        {eff.badge}
                      </span>
                    </div>
                  </div>
                  {isSelected && (
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-600 shrink-0 mt-1"></span>
                  )}
                </div>
                <div className="text-[11px] text-gray-600 leading-snug mt-1">
                  {eff.desc}
                </div>
              </button>
            );
          })}
        </div>

        {/* Cover Opening Style Selection */}
        <div className="pt-3 border-t border-amber-200/70 space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-950">
              Cover Opening Style
            </label>
            <span className="text-[11px] text-amber-700">Initial Tap Animation</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {COVER_STYLES.map((cov) => {
              const isSelected = (data.coverStyle || 'classic-book') === cov.id;
              return (
                <button
                  key={cov.id}
                  type="button"
                  onClick={() => onChange({ coverStyle: cov.id })}
                  className={`p-2.5 rounded-lg border text-center transition flex flex-col items-center justify-between gap-1 ${
                    isSelected
                      ? 'border-amber-600 bg-white ring-2 ring-amber-500/20 shadow-xs'
                      : 'border-amber-200/60 hover:border-amber-300 bg-white/60'
                  }`}
                >
                  <span className="text-xl">{cov.icon}</span>
                  <div className="font-semibold text-[11px] text-gray-900 leading-tight">
                    {cov.title}
                  </div>
                  <div className="text-[9px] text-gray-500 leading-tight line-clamp-2">
                    {cov.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Color Presets */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700">
            Curated Wedding Palettes
          </label>
          <span className="text-[11px] text-gray-400">Deep Contrast &amp; Classic Light</span>
        </div>

        {/* Contrast Filter Pills */}
        <div className="flex items-center gap-1.5 mb-3">
          <button
            type="button"
            onClick={() => setThemeFilter('all')}
            className={`px-2.5 py-1 text-xs rounded-full transition font-medium ${
              themeFilter === 'all'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All Palettes ({THEME_PRESETS.length})
          </button>
          <button
            type="button"
            onClick={() => setThemeFilter('dark')}
            className={`px-2.5 py-1 text-xs rounded-full transition font-medium ${
              themeFilter === 'dark'
                ? 'bg-slate-900 text-amber-300 shadow-xs'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            🌙 Deep Regal (High Contrast)
          </button>
          <button
            type="button"
            onClick={() => setThemeFilter('light')}
            className={`px-2.5 py-1 text-xs rounded-full transition font-medium ${
              themeFilter === 'light'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            ☀️ Classic Light &amp; Pastel
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredThemes.map((t) => {
            const isSelected = data.theme.id === t.id;
            const isDark = t.category === 'dark';
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChange({ theme: t })}
                className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                  isSelected
                    ? 'border-rose-600 bg-rose-50/50 ring-2 ring-rose-500/20 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div>
                  <div className="font-semibold text-xs text-gray-900 flex items-center gap-1.5">
                    <span>{t.name}</span>
                    {isDark && (
                      <span className="text-[9px] font-bold uppercase tracking-wider bg-slate-900 text-amber-300 px-1.5 py-0.2 rounded">
                        Dark Contrast
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="w-5 h-5 rounded-full border border-black/10 shadow-inner" style={{ backgroundColor: t.primary }} title="Primary"></span>
                    <span className="w-5 h-5 rounded-full border border-black/10 shadow-inner" style={{ backgroundColor: t.accent }} title="Gold Accent"></span>
                    <span className="w-5 h-5 rounded-full border border-black/10 shadow-inner" style={{ backgroundColor: t.bgDark }} title="Outer Background"></span>
                    <span className="w-5 h-5 rounded-full border border-black/10 shadow-inner" style={{ backgroundColor: t.bgLight }} title="Center Glow"></span>
                  </div>
                </div>
                {isSelected && (
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Background Visual Atmosphere Selection */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700">
              Background Visual Atmosphere
            </label>
          </div>
          <span className="text-[11px] text-gray-400">Ambient floating effects</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {BACKGROUND_STYLES.map((bg) => {
            const isSelected = (data.backgroundStyle || 'silk-orbs') === bg.id;
            return (
              <button
                key={bg.id}
                type="button"
                onClick={() => onChange({ backgroundStyle: bg.id })}
                className={`p-3 rounded-xl border text-left transition flex flex-col justify-between gap-1.5 ${
                  isSelected
                    ? 'border-amber-600 bg-amber-50/70 ring-2 ring-amber-500/20 shadow-xs'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-xl">{bg.icon}</span>
                  {isSelected && <span className="w-2 h-2 rounded-full bg-amber-600"></span>}
                </div>
                <div>
                  <div className="font-semibold text-xs text-gray-900 leading-tight">{bg.label}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5 line-clamp-2 leading-tight">{bg.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Color Overrides */}
      <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
        <div className="text-xs font-semibold uppercase tracking-wider text-gray-700">
          Fine-tune Background &amp; Accent Colors <span className="text-gray-400 font-normal lowercase ml-1">(optional)</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Primary Color</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={data.theme.primary}
                onChange={(e) =>
                  onChange({
                    theme: { ...data.theme, primary: e.target.value },
                  })
                }
                className="w-8 h-8 rounded border border-gray-300 cursor-pointer bg-white"
              />
              <span className="text-xs font-mono font-medium text-gray-700">{data.theme.primary}</span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Gold Accent</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={data.theme.accent}
                onChange={(e) =>
                  onChange({
                    theme: { ...data.theme, accent: e.target.value },
                  })
                }
                className="w-8 h-8 rounded border border-gray-300 cursor-pointer bg-white"
              />
              <span className="text-xs font-mono font-medium text-gray-700">{data.theme.accent}</span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Background Glow</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={data.theme.bgDark}
                onChange={(e) =>
                  onChange({
                    theme: { ...data.theme, bgDark: e.target.value },
                  })
                }
                className="w-8 h-8 rounded border border-gray-300 cursor-pointer bg-white"
              />
              <span className="text-xs font-mono font-medium text-gray-700">{data.theme.bgDark}</span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Page Center</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={data.theme.bgLight}
                onChange={(e) =>
                  onChange({
                    theme: { ...data.theme, bgLight: e.target.value },
                  })
                }
                className="w-8 h-8 rounded border border-gray-300 cursor-pointer bg-white"
              />
              <span className="text-xs font-mono font-medium text-gray-700">{data.theme.bgLight}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Emblem / Symbol Selection with Category Filter */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700">
              Medallion Emblem
            </label>
          </div>
          <span className="text-[11px] text-gray-400">Renders in gold on cover &amp; scroll</span>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-2.5 py-1 text-xs rounded-full whitespace-nowrap transition font-medium ${
                selectedCategory === cat.id
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Emblems Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {filteredEmblems.map((sym) => {
            const isSelected = data.symbol.type === sym.type;
            return (
              <button
                key={sym.type}
                type="button"
                onClick={() =>
                  onChange({
                    symbol: { ...data.symbol, type: sym.type },
                  })
                }
                className={`p-3 rounded-xl border text-center transition flex flex-col items-center justify-between gap-1.5 ${
                  isSelected
                    ? 'border-amber-600 bg-amber-50/70 ring-2 ring-amber-500/20 shadow-xs'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-linear-to-b from-amber-50 to-orange-50 border border-amber-200 flex items-center justify-center p-1 shadow-inner">
                  {sym.previewSvg}
                </div>
                <div>
                  <div className="font-semibold text-xs text-gray-900 leading-tight">{sym.label}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5 line-clamp-2 leading-tight">{sym.desc}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Monogram Custom Text Input */}
        {data.symbol.type === 'monogram' && (
          <div className="mt-3 p-3.5 bg-amber-50 rounded-xl border border-amber-200 space-y-2 animate-in fade-in">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-amber-950">
                Couple Monogram Initials (e.g. K &amp; K)
              </label>
              <span className="text-[10px] text-amber-700">Max 8 characters</span>
            </div>
            <input
              type="text"
              maxLength={8}
              value={data.symbol.monogramText}
              onChange={(e) =>
                onChange({
                  symbol: { ...data.symbol, monogramText: e.target.value },
                })
              }
              placeholder="e.g. K & K or R & P"
              className="w-full max-w-xs px-3 py-1.5 text-sm font-bold text-gray-900 bg-white border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none font-serif text-center shadow-xs"
            />
            <p className="text-[11px] text-amber-800">
              These initials will be elegantly engraved in gold on the book cover and parchment scroll.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
