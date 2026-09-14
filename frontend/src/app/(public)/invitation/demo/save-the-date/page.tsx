'use client';

import { SaveTheDateExperience } from '@/components/invitations/save-the-date/save-the-date-experience';
import type { PublicInvitation } from '@/lib/invitation-types';
import { createDefaultServiceOptions } from '@/lib/invitation-types';

const DEMO_INVITATION: PublicInvitation = {
  organizerNames: 'Clara & Hugo',
  eventType: 'mariage',
  eventTypeLabel: 'Mariage',
  eventDate: '2027-06-15',
  eventTime: '15:00',
  venue: 'Château de la Vallée',
  address: '123 Route des Vignes, Bordeaux',
  description: 'Nous avons hâte de célébrer ce jour avec vous.',
  coverUrl: '',
  templateKey: 'save-the-date',
  customization: {
    musicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  serviceOptions: createDefaultServiceOptions(),
  phoneRequired: false,
  linkEffectiveActive: true,
  rsvpFormOpen: true,
};

/** Aperçu local — /invitation/demo/save-the-date */
export default function SaveTheDateDemoPage() {
  return <SaveTheDateExperience token="demo" invitation={DEMO_INVITATION} />;
}
