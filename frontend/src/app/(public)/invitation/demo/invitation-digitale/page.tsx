'use client';

import { EleganzaExperience } from '@/components/invitations/eleganza/eleganza-experience';
import type { PublicInvitation } from '@/lib/invitation-types';
import { createDefaultServiceOptions } from '@/lib/invitation-types';

const DEMO_INVITATION: PublicInvitation = {
  organizerNames: 'Isabella & Marco',
  eventType: 'mariage',
  eventTypeLabel: 'Wedding',
  eventDate: '2027-09-12',
  eventTime: '17:00',
  venue: 'Villa Cipressi',
  address: 'Lake Como, Italy',
  description:
    'Nestled among cypress trees and rose gardens, Villa Cipressi offers an unforgettable setting for our celebration of love.',
  coverUrl:
    'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&h=500&fit=crop',
  galleryUrls: [
    'https://images.unsplash.com/photo-1519167758481-83f29da85146?w=800&h=500&fit=crop',
    'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&h=500&fit=crop',
  ],
  dressCode: 'Tuscan Garden Black Tie, Long gowns and tuxedos, Soft garden tones, Please avoid white',
  program: [
    { time: '5:30 PM', label: 'Welcome' },
    { time: '6:00 PM', label: 'Ceremony' },
    { time: '7:00 PM', label: 'Cocktail' },
    { time: '9:00 PM', label: 'Dinner' },
    { time: '11:30 PM', label: 'Dancing' },
  ],
  extraInfo:
    'Your presence is the greatest gift. If you wish to contribute to our new life together, we leave our details here.',
  templateKey: 'invitation-digitale',
  customization: {
    musicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    eleganzaVenuePhotoUrl:
      'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&h=500&fit=crop',
    eleganzaCelebrationPhotoUrl:
      'https://images.unsplash.com/photo-1519167758481-83f29da85146?w=800&h=500&fit=crop',
    practicalInfo: {
      rsvpDeadline: '2027-04-01',
      giftRegistry: 'IBAN IT60 X054 2811 1010 0000 0123 456',
    },
  },
  practicalInfo: {
    rsvpDeadline: '2027-04-01',
    giftRegistry: 'IBAN IT60 X054 2811 1010 0000 0123 456',
  },
  serviceOptions: createDefaultServiceOptions(),
  phoneRequired: false,
  linkEffectiveActive: true,
  rsvpFormOpen: true,
  rsvpDeadline: '2027-04-01',
};

/** Aperçu local — /invitation/demo/invitation-digitale */
export default function EleganzaDemoPage() {
  return <EleganzaExperience token="demo" invitation={DEMO_INVITATION} />;
}
