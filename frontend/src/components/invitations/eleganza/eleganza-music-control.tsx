'use client';

import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useInvitationMusic } from '@/components/invitations/use-invitation-music';

interface EleganzaMusicControlProps {
  token: string;
  musicUrl?: string;
}

export function EleganzaMusicControl({ token, musicUrl }: EleganzaMusicControlProps) {
  const { playing, toggle, available } = useInvitationMusic(token, musicUrl);

  if (!available) return null;

  return (
    <button
      type="button"
      className="elg-music-btn"
      onClick={() => void toggle()}
      aria-label={playing ? 'Couper la musique' : 'Activer la musique'}
      title={playing ? 'Couper la musique' : 'Musique d\'ambiance'}
    >
      {playing ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
    </button>
  );
}
