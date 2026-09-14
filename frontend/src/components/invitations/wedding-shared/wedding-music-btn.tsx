'use client';

import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useInvitationMusic } from '@/components/invitations/use-invitation-music';

interface WeddingMusicBtnProps {
  token: string;
  musicUrl?: string;
  className: string;
}

export function WeddingMusicBtn({ token, musicUrl, className }: WeddingMusicBtnProps) {
  const { playing, toggle, available } = useInvitationMusic(token, musicUrl);
  if (!available) return null;
  return (
    <button type="button" className={className} onClick={() => void toggle()} aria-label={playing ? 'Couper la musique' : 'Musique'}>
      {playing ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
    </button>
  );
}
