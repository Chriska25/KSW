'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Playfair_Display } from 'next/font/google';
import type { PublicInvitation } from '@/lib/invitation-types';
import { PublicInvitationView } from '@/components/invitations/public-invitation-view';
import { EnvelopeIntro } from './envelope-intro';
import { SaveTheDateCard } from './save-the-date-card';
import {
  STD_COPY,
  coupleInitials,
  markStdProgress,
  readStdProgress,
} from './save-the-date-utils';
import './save-the-date.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['italic', 'normal'],
  display: 'swap',
});

const PLACEHOLDER_PHOTO =
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=400&fit=crop&grayscale';

interface SaveTheDateExperienceProps {
  token: string;
  invitation: PublicInvitation;
}

export function SaveTheDateExperience({ token, invitation }: SaveTheDateExperienceProps) {
  // État identique serveur + 1er rendu client — localStorage lu après hydratation
  const [hydrated, setHydrated] = useState(false);
  const [showEnvelope, setShowEnvelope] = useState(true);
  const [scratchDone, setScratchDone] = useState(false);
  const [showRsvp, setShowRsvp] = useState(false);

  useEffect(() => {
    const progress = readStdProgress(token);
    setShowEnvelope(!progress.envelopeOpened);
    setScratchDone(progress.scratchDone);
    setHydrated(true);
  }, [token]);

  const initials = coupleInitials(invitation.organizerNames);
  const photoSrc =
    invitation.customization?.scratchImageUrl ||
    invitation.coverUrl ||
    invitation.galleryUrls?.[0] ||
    PLACEHOLDER_PHOTO;

  const handleEnvelopeOpen = useCallback(() => {
    markStdProgress(token, 'envelope');
    setShowEnvelope(false);
  }, [token]);

  const handleScratchRevealed = useCallback(() => {
    markStdProgress(token, 'scratch');
    setScratchDone(true);
  }, [token]);

  useEffect(() => {
    document.documentElement.style.overflow = showEnvelope ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [showEnvelope]);

  const rootStyle = {
    '--font-std-serif': `${playfair.style.fontFamily}, Georgia, serif`,
    '--font-std-sans': 'system-ui, -apple-system, sans-serif',
  } as React.CSSProperties;

  if (!hydrated) {
    return (
      <div
        className={`std-root std-root--loading ${playfair.className}`}
        style={rootStyle}
        aria-hidden
      />
    );
  }

  return (
    <div className={`std-root ${playfair.className}`} style={rootStyle}>
      {showEnvelope && (
        <EnvelopeIntro
          initials={initials}
          tapLabel={STD_COPY.fr.tapOpen}
          onOpen={handleEnvelopeOpen}
        />
      )}

      {!showEnvelope && (
        <div className="std-main">
          <SaveTheDateCard
            coupleNames={invitation.organizerNames}
            eventDate={invitation.eventDate}
            eventTime={invitation.eventTime}
            venue={invitation.venue || invitation.address}
            description={invitation.description}
            photoSrc={photoSrc}
            musicUrl={invitation.customization?.musicUrl}
            scratchDone={scratchDone}
            onScratchRevealed={handleScratchRevealed}
            onRsvpClick={() => {
              setShowRsvp(true);
              setTimeout(() => {
                document.getElementById('std-rsvp')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 150);
            }}
          />

          {showRsvp && (
            <>
              <div className="std-rsvp-divider" aria-hidden />
              <section id="std-rsvp" className="std-rsvp-section">
                <PublicInvitationView token={token} invitation={invitation} variant="embedded" />
              </section>
            </>
          )}
        </div>
      )}
    </div>
  );
}
