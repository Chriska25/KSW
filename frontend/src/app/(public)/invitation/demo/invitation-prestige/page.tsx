'use client';

import { PrestigeExperience } from '@/components/invitations/prestige/prestige-experience';
import type { PublicInvitation } from '@/lib/invitation-types';
import { createDefaultServiceOptions } from '@/lib/invitation-types';

const DEMO: PublicInvitation = {
  organizerNames: 'Élise & Alexandre',
  eventType: 'mariage',
  eventDate: '2027-11-08',
  eventTime: '18:00',
  venue: 'Hôtel de Crillon',
  address: 'Paris, France',
  description:
    'Une soirée d\'exception pour célébrer notre union. Black tie, champagne et musique live jusqu\'à l\'aube.',
  coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&h=800&fit=crop',
  galleryUrls: [
    'https://images.unsplash.com/photo-1519167758481-83f29da85146?w=800&h=500&fit=crop',
  ],
  dressCode: 'Black tie · Smoking & longues robes',
  program: [
    { time: '18:00', label: 'Cocktail de bienvenue' },
    { time: '19:00', label: 'Cérémonie' },
    { time: '20:30', label: 'Dîner gastronomique' },
    { time: '23:00', label: 'Ouverture du bal' },
  ],
  templateKey: 'invitation-prestige',
  customization: {
    musicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
  },
  serviceOptions: createDefaultServiceOptions(),
  phoneRequired: false,
  linkEffectiveActive: true,
  rsvpFormOpen: true,
};

export default function PrestigeDemoPage() {
  return <PrestigeExperience token="demo" invitation={DEMO} />;
}
