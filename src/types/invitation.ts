export type SymbolType =
  // Universal & Modern
  | 'monogram'
  | 'rings'
  | 'infinity-heart'
  | 'royal-crest'
  | 'star'
  // Hindu & Vedic
  | 'ganesha'
  | 'om'
  | 'kalash'
  | 'peacock'
  | 'lotus'
  // Christian Traditions (15 options)
  | 'cross'
  | 'celtic-cross'
  | 'st-thomas-cross'
  | 'jerusalem-cross'
  | 'chi-rho'
  | 'cross-rings'
  | 'cross-wreath'
  | 'cross-crown'
  | 'dove'
  | 'trinity-knot'
  | 'open-bible'
  | 'anchor-cross'
  | 'trefoil-cross'
  | 'sacred-heart'
  | 'wedding-bells-cross'
  // Islamic & Nikah
  | 'crescent'
  | 'islamic-star'
  // Sikh (Anand Karaj)
  | 'ik-onkar'
  | 'khanda';

export type BackgroundStyle =
  | 'silk-orbs'
  | 'sparkle-stars'
  | 'rose-petals'
  | 'royal-mandala'
  | 'gold-confetti'
  | 'clean-minimal'
  | 'royal-diyas'
  | 'eucalyptus-leaves'
  | 'crystal-bokeh'
  | 'royal-fireworks'
  | 'sky-lanterns'
  | 'golden-butterflies';

export type RevealEffect =
  | 'scroll-reveal'   // Scrolling through with whole revealing effect (staggered cascade reveals + progress bar)
  | 'click-scroll'    // After clicking book, click-to-scroll / tap to advance step-by-step with floating next/prev dock
  | 'carousel'        // Full-page story card deck with horizontal swipe, arrow buttons & top story bars
  | 'royal-scroll'    // Royal parchment unrolling presentation with ornate gold borders
  | 'book-flip';      // 3D book album page flip experience

export type CoverStyle =
  | 'classic-book'    // 3D Royal Hardcover Book
  | 'royal-envelope'  // Royal Wax-Sealed Envelope that breaks open
  | 'gatefold-doors'  // Palace Golden Double Doors swinging open
  | 'royal-scroll';   // Unrolling Royal Decree with golden rods

export interface ThemeColors {
  id: string;
  name: string;
  category?: 'dark' | 'light';
  primary: string;       // e.g. #6e1f2f (headers, primary buttons, accents)
  accent: string;        // e.g. #b98a2e (gold lines, borders, stars)
  accentLight: string;   // e.g. #e9d3a1 (light gold text, highlight)
  bgDark: string;        // e.g. #0b1329 (outer background tone)
  bgLight: string;       // e.g. #162244 (center page gradient / parchment tone)
  ink: string;           // e.g. #f8fafc (body text color)
}

export interface WeddingEvent {
  id: string;
  enabled: boolean;
  title: string;          // e.g. "Wedding ceremony"
  date: string;           // YYYY-MM-DD e.g. "2026-12-10"
  time: string;           // e.g. "10:30 AM"
  venue: string;          // e.g. "Lakshmi Puram, Jandrapeta"
  city: string;           // e.g. "Chirala"
  mapQuery: string;       // e.g. "Lakshmi Puram Jandrapeta Chirala"
  isMainCountdown?: boolean; // event that the live countdown targets
}

export interface GalleryPhoto {
  id: string;
  url: string;            // Data URI or HTTPS image URL
  caption: string;        // e.g. "Sweet beginnings"
  alt: string;            // Accessibility description
}

export interface InvitationData {
  couple: {
    groomName: string;
    brideName: string;
    showParents: boolean;
    groomParents: string;
    brideParents: string;
    invitationMessage: string;
    familySignoff: string;
  };
  symbol: {
    type: SymbolType;
    monogramText: string; // e.g. "K & K"
  };
  theme: ThemeColors;
  backgroundStyle?: BackgroundStyle; // e.g. "silk-orbs"
  revealEffect?: RevealEffect;       // e.g. "scroll-reveal" | "click-scroll" | "carousel" | "royal-scroll" | "book-flip"
  coverStyle?: CoverStyle;           // e.g. "classic-book" | "royal-envelope" | "gatefold-doors" | "royal-scroll"
  events: WeddingEvent[];
  story: {
    enabled: boolean;
    title: string;
    subtitle: string;
    photos: GalleryPhoto[];
  };
  heroPhoto: {
    enabled: boolean;
    url: string;
  };
  music: {
    enabled: boolean;
    title: string;
    url: string; // YouTube / Spotify link
  };
  location: {
    enabled: boolean;
    inputMode?: 'paste' | 'search';
    mapLinkUrl?: string; // Direct Google Maps share link (e.g. https://maps.app.goo.gl/...)
    title: string;
    subtitle: string;
    mainVenue: string;
    mainCity: string;
    mapQuery: string;
    copyAddressText: string;
    secondaryVenueNote: string;
    secondaryMapQuery: string;
  };
  rsvp: {
    enabled: boolean;
    type: 'whatsapp' | 'phone' | 'link';
    phoneNumber: string; // e.g. "919876543210"
    message: string;
    linkUrl: string;
    buttonText: string;
  };
}
