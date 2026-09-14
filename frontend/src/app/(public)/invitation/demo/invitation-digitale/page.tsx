'use client';

import { PublicInvitationView } from '@/components/invitations/public-invitation-view';
import type { PublicInvitation } from '@/lib/invitation-types';
import { createDefaultServiceOptions } from '@/lib/invitation-types';

const DEMO_INVITATION: PublicInvitation = {
  organizerNames: 'Sophie & Antoine',
  eventType: 'mariage',
  eventTypeLabel: 'Mariage',
  eventDate: '2027-09-20',
  eventTime: '16:00',
  venue: 'Domaine des Oliviers',
  address: '45 Chemin du Soleil, Aix-en-Provence',
  description:
    'C\'est avec une immense joie que nous vous invitons à célébrer notre union. Votre présence compte énormément pour nous.',
  coverUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=800&fit=crop',
  galleryUrls: [
    'https://images.unsplash.com/photo-1465495976277-4387d110b28f?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&h=400&fit=crop',
  ],
  dressCode: 'Tenue de soirée',
  program: [
    { time: '16:00', label: 'Cérémonie civile' },
    { time: '17:30', label: 'Cocktail dans les jardins' },
    { time: '20:00', label: 'Dîner & soirée dansante' },
  ],
  templateKey: 'invitation-digitale',
  customization: {
    primaryColor: '#d4af37',
  },
  serviceOptions: createDefaultServiceOptions(),
  phoneRequired: false,
  linkEffectiveActive: true,
  rsvpFormOpen: true,
};

/** Aperçu local — /invitation/demo/invitation-digitale */
export default function InvitationDigitaleDemoPage() {
  return <PublicInvitationView token="demo" invitation={DEMO_INVITATION} />;
}
