'use client';

import React from 'react';
import { Playfair_Display } from 'next/font/google';
import type { PublicInvitation } from '@/lib/invitation-types';
import { buildWeddingInvitationData } from '@/components/invitations/wedding-shared/wedding-invitation-data';
import { WeddingCountdown } from '@/components/invitations/wedding-shared/wedding-countdown';
import { WeddingMusicBtn } from '@/components/invitations/wedding-shared/wedding-music-btn';
import { WeddingRsvp } from '@/components/invitations/wedding-shared/wedding-rsvp';
import { useScrollReveal } from '@/components/invitations/eleganza/use-scroll-reveal';
import './romance.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
});

function Reveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, visible } = useScrollReveal<HTMLElement>();
  return (
    <section ref={ref} className={`rom-section ${className} ${visible ? 'is-visible' : ''}`}>
      {children}
    </section>
  );
}

interface RomanceExperienceProps {
  token: string;
  invitation: PublicInvitation;
}

export function RomanceExperience({ token, invitation }: RomanceExperienceProps) {
  const d = buildWeddingInvitationData(invitation);
  const style = { '--font-rom-serif': `${playfair.style.fontFamily}, Georgia, serif` } as React.CSSProperties;

  return (
    <div className={`rom-root ${playfair.className}`} style={style}>
      <WeddingMusicBtn token={token} musicUrl={d.musicUrl} className="rom-music-btn" />

      <header className="rom-hero">
        {d.heroPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={d.heroPhoto} alt="" className="rom-hero-img" loading="eager" />
        ) : (
          <div className="rom-hero-placeholder" />
        )}
        <div className="rom-hero-overlay" />
        <div className="rom-hero-content">
          <p className="rom-micro">Nous nous marions</p>
          <h1 className="rom-names">
            {d.name1}
            <span className="rom-amp">&</span>
            {d.name2}
          </h1>
          <p className="rom-date">{d.dateLong}</p>
          {(d.venue || d.address) && (
            <p className="rom-venue">{[d.venue, d.address].filter(Boolean).join(' · ')}</p>
          )}
        </div>
      </header>

      <main className="rom-main">
        {d.targetDate && (
          <Reveal>
            <WeddingCountdown target={d.targetDate} classPrefix="rom" label="D'ici le grand jour" />
          </Reveal>
        )}

        <Reveal>
          <h2 className="rom-title italic">Notre histoire</h2>
          <p className="rom-body">{d.description}</p>
        </Reveal>

        {d.secondaryPhoto && (
          <Reveal className="rom-photo-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={d.secondaryPhoto} alt="" className="rom-photo" loading="lazy" />
          </Reveal>
        )}

        {(d.venue || d.eventTime) && (
          <Reveal>
            <h2 className="rom-title">Cérémonie</h2>
            <div className="rom-details">
              {d.venue && <p className="rom-title-sm">{d.venue}</p>}
              {d.address && <p className="rom-body-sm">{d.address}</p>}
              {d.eventTime && <p className="rom-body-sm">À {d.eventTime}</p>}
            </div>
            {d.mapUrl && (
              <a href={d.mapUrl} target="_blank" rel="noopener noreferrer" className="rom-btn">
                Voir le plan
              </a>
            )}
          </Reveal>
        )}

        {d.program.length > 0 && (
          <Reveal>
            <h2 className="rom-title">Programme</h2>
            <ul className="rom-program">
              {d.program.map((item) => (
                <li key={`${item.time}-${item.label}`}>
                  {item.time && <span className="rom-program-time">{item.time}</span>}
                  <span className="rom-program-label">{item.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {d.dressCode && (
          <Reveal>
            <h2 className="rom-title italic">Dress code</h2>
            <p className="rom-body-sm">{d.dressCode}</p>
          </Reveal>
        )}

        <Reveal>
          <WeddingRsvp token={token} invitation={invitation} classPrefix="rom" rsvpDeadline={d.rsvpDeadline} />
        </Reveal>

        <footer className="rom-footer">
          <p className="rom-micro">KSW Studio · Romance</p>
        </footer>
      </main>
    </div>
  );
}
