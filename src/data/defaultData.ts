import { InvitationData } from '../types/invitation';
import { THEME_PRESETS } from './themes';
import { getNumberedPhotoPlaceholder } from '../lib/placeholders';

export const initialInvitationData: InvitationData = {
  couple: {
    groomName: "Groom's Name",
    brideName: "Bride's Name",
    showParents: true,
    groomParents: "Son of Mr. & Mrs. Groom's Parents",
    brideParents: "Daughter of Mr. & Mrs. Bride's Parents",
    invitationMessage: 'Together with their families, cordially invite you to join them in celebrating their holy matrimony.',
    familySignoff: 'With love and warm blessings from both families',
  },
  symbol: {
    type: 'cross',
    monogramText: 'G & B',
  },
  theme: THEME_PRESETS[0],
  backgroundStyle: 'silk-orbs',
  revealEffect: 'scroll-reveal',
  coverStyle: 'classic-book',
  events: [
    {
      id: 'event-1',
      enabled: true,
      title: 'Wedding Ceremony',
      date: '2027-02-14',
      time: '10:30 AM',
      venue: 'Grand Palace Convention Hall',
      city: 'City Name',
      mapQuery: 'Grand Palace Convention Hall City Name',
      isMainCountdown: true,
    },
    {
      id: 'event-2',
      enabled: true,
      title: 'Wedding Reception',
      date: '2027-02-15',
      time: '06:30 PM',
      venue: 'Royal Orchid Banquet Center',
      city: 'City Name',
      mapQuery: 'Royal Orchid Banquet Center City Name',
      isMainCountdown: false,
    },
  ],
  story: {
    enabled: true,
    title: 'Our Story',
    subtitle: 'Swipe through our favorite memories',
    photos: [
      {
        id: 'photo-1',
        url: getNumberedPhotoPlaceholder(1),
        caption: 'Our Beginning',
        alt: 'Photo 1',
      },
      {
        id: 'photo-2',
        url: getNumberedPhotoPlaceholder(2),
        caption: 'The Journey Together',
        alt: 'Photo 2',
      },
      {
        id: 'photo-3',
        url: getNumberedPhotoPlaceholder(3),
        caption: 'Forever & Always',
        alt: 'Photo 3',
      },
    ],
  },
  heroPhoto: {
    enabled: false,
    url: '',
  },
  music: {
    enabled: true,
    title: 'Wedding Theme Song',
    url: 'https://www.youtube.com/watch?v=2Vv-BfVoq4g',
  },
  location: {
    enabled: true,
    inputMode: 'paste',
    mapLinkUrl: '',
    title: 'Venue & Directions',
    subtitle: 'Tap the map to open directions in Google Maps',
    mainVenue: 'Grand Palace Convention Hall',
    mainCity: 'City Name',
    mapQuery: 'Grand Palace Convention Hall City Name',
    copyAddressText: 'Door No. 12-34, Main Road, Near City Center, City Name - 500001',
    secondaryVenueNote: 'Reception Venue: Royal Orchid Banquet Center',
    secondaryMapQuery: 'Royal Orchid Banquet Center City Name',
  },
  rsvp: {
    enabled: true,
    type: 'whatsapp',
    phoneNumber: '919876543210',
    message: 'Hi! I would love to attend the wedding celebration.',
    linkUrl: '',
    buttonText: 'RSVP via WhatsApp',
  },
};
