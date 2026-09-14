'use client';

import { RomanceExperience } from '@/components/invitations/romance/romance-experience';
import type { PublicInvitation } from '@/lib/invitation-types';
import { createDefaultServiceOptions } from '@/lib/invitation-types';

const DEMO: PublicInvitation = {
  organizerNames: 'Camille & Julien',
  eventType: 'mariage',
  eventDate: '2027-07-18',
  eventTime: '16:30',
  venue: 'Château de Vaux-le-Vicomte',
  address: 'Maincy, France',
  description:
    'Deux chemins se sont croisés, deux cœurs ont choisi de ne faire qu\'un. Nous serions honorés de célébrer ce jour à vos côtés.',
  coverUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=800&fit=crop',
  galleryUrls: [
    'https://images.unsplash.com/photo-1465495976277-4387d110b28f?w=800&h=500&fit=crop',
  ],
  dressCode: 'Tenue de cocktail — tons pastel bienvenus',
  program: [
    { time: '16:30', label: 'Accueil des invités' },
    { time: '17:00', label: 'Cérémonie laïque' },
    { time: '18:30', label: 'Vin d\'honneur' },
    { time: '20:30', label: 'Dîner & soirée' },
  ],
  templateKey: 'invitation-romance',
  customization: {
    musicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
  serviceOptions: createDefaultServiceOptions(),
  phoneRequired: false,
  linkEffectiveActive: true,
  rsvpFormOpen: true,
};

export default function RomanceDemoPage() {
  return <RomanceExperience token="demo" invitation={DEMO} />;
}
