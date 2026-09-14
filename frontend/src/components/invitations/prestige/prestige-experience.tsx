'use client';

import React from 'react';
import { Cormorant_Garamond } from 'next/font/google';
import type { PublicInvitation } from '@/lib/invitation-types';
import { buildWeddingInvitationData } from '@/components/invitations/wedding-shared/wedding-invitation-data';
import { WeddingCountdown } from '@/components/invitations/wedding-shared/wedding-countdown';
import { WeddingMusicBtn } from '@/components/invitations/wedding-shared/wedding-music-btn';
import { WeddingRsvp } from '@/components/invitations/wedding-shared/wedding-rsvp';
import { useScrollReveal } from '@/components/invitations/eleganza/use-scroll-reveal';
import './prestige.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
});

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const { ref, visible } = useScrollReveal<HTMLElement>();
  return (
    <section ref={ref} className={`pre-section ${className} ${visible ? 'is-visible' : ''}`}>
      {children}
    </section>
  );
}

function initials(name1: string, name2: string): string {
  return `${name1.charAt(0)}${name2.charAt(0)}`.toUpperCase();
}

interface PrestigeExperienceProps {
  token: string;
  invitation: PublicInvitation;
}

export function PrestigeExperience({ token, invitation }: PrestigeExperienceProps) {
  const d = buildWeddingInvitationData(invitation);
  const style = { '--font-pre-serif': `${cormorant.style.fontFamily}, Georgia, serif` } as React.CSSProperties;

  return (
    <div className={`pre-root ${cormorant.className}`} style={style}>
      <WeddingMusicBtn token={token} musicUrl={d.musicUrl} className="pre-music-btn" />

      <header className="pre-hero">
        {d.heroPhoto && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={d.heroPhoto} alt="" className="pre-hero-img" loading="eager" />
        )}
        <div className="pre-hero-inner">
          <div className="pre-monogram">{initials(d.name1, d.name2)}</div>
          <div className="pre-rule" />
          <h1 className="pre-names">
            {d.name1} <span className="pre-amp">&</span> {d.name2}
          </h1>
          <p className="pre-date">{d.dateLong}</p>
          {(d.venue || d.address) && (
            <p className="pre-venue">{[d.venue, d.address].filter(Boolean).join(' · ')}</p>
          )}
        </div>
      </header>

      <main className="pre-main">
        {d.targetDate && (
          <Reveal>
            <WeddingCountdown target={d.targetDate} classPrefix="pre" label="The countdown" />
          </Reveal>
        )}

        <Reveal>
          <div className="pre-card">
            <h2 className="pre-title">Invitation</h2>
            <p className="pre-body">{d.description}</p>
          </div>
        </Reveal>

        {(d.venue || d.eventTime) && (
          <Reveal>
            <div className="pre-card">
              <h2 className="pre-title italic">When & Where</h2>
              <div className="pre-gold-line" />
              {d.venue && <p className="pre-title-sm">{d.venue}</p>}
              {d.address && <p className="pre-body-sm">{d.address}</p>}
              {d.eventTime && <p className="pre-micro">CEREMONY · {d.eventTime}</p>}
              {d.mapUrl && (
                <a href={d.mapUrl} target="_blank" rel="noopener noreferrer" className="pre-btn">
                  View map
                </a>
              )}
            </div>
          </Reveal>
        )}

        {d.program.length > 0 && (
          <Reveal>
            <h2 className="pre-title">Programme</h2>
            <div className="pre-program-grid">
              {d.program.map((item) => (
                <div key={`${item.time}-${item.label}`} className="pre-program-card">
                  {item.time && <span className="pre-micro">{item.time}</span>}
                  <span className="pre-program-label">{item.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        )}

        {d.dressCode && (
          <Reveal>
            <div className="pre-card pre-card--accent">
              <h2 className="pre-title italic">Dress Code</h2>
              <p className="pre-body-sm">{d.dressCode}</p>
            </div>
          </Reveal>
        )}

        {d.secondaryPhoto && d.secondaryPhoto !== d.heroPhoto && (
          <Reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={d.secondaryPhoto} alt="" className="pre-photo" loading="lazy" />
          </Reveal>
        )}

        <Reveal>
          <WeddingRsvp token={token} invitation={invitation} classPrefix="pre" rsvpDeadline={d.rsvpDeadline} />
        </Reveal>

        <footer className="pre-footer">
          <div className="pre-gold-line pre-gold-line--short" />
          <p className="pre-micro">KSW Studio · Prestige</p>
        </footer>
      </main>
    </div>
  );
}
