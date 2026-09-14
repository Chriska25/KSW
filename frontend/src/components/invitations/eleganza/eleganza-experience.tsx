'use client';

import React, { useEffect, useState } from 'react';
import { Cormorant_Garamond } from 'next/font/google';
import type { PublicInvitation } from '@/lib/invitation-types';
import { DoubleDoors } from './double-doors';
import { EleganzaContent } from './eleganza-content';
import { EleganzaMusicControl } from './eleganza-music-control';
import { readDoorsOpened } from './eleganza-utils';
import './eleganza.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
});

interface EleganzaExperienceProps {
  token: string;
  invitation: PublicInvitation;
}

export function EleganzaExperience({ token, invitation }: EleganzaExperienceProps) {
  const [hydrated, setHydrated] = useState(false);
  const [doorsOpen, setDoorsOpen] = useState(false);

  useEffect(() => {
    setDoorsOpen(readDoorsOpened(token));
    setHydrated(true);
  }, [token]);

  const rootStyle = {
    '--font-elg-serif': `${cormorant.style.fontFamily}, "Playfair Display", Georgia, serif`,
  } as React.CSSProperties;

  if (!hydrated) {
    return (
      <div
        className={`elg-root elg-root--loading ${cormorant.className}`}
        style={rootStyle}
        aria-hidden
      />
    );
  }

  return (
    <div className={`elg-root ${cormorant.className}`} style={rootStyle}>
      {!doorsOpen && (
        <DoubleDoors
          token={token}
          initiallyOpen={false}
          onOpen={() => setDoorsOpen(true)}
        />
      )}

      <div className={`elg-main ${doorsOpen ? 'is-open' : ''}`}>
        <EleganzaMusicControl token={token} musicUrl={invitation.customization?.musicUrl} />
        <EleganzaContent token={token} invitation={invitation} />
      </div>
    </div>
  );
}
