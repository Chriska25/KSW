'use client';

import React from 'react';
import type { PublicInvitation } from '@/lib/invitation-types';
import {
  FloralBorder,
  FloralCrown,
  OvalFloralFrame,
  ProgramIcon,
  TempleIllustration,
  VaseMedallion,
  VenueWatercolor,
  WeddingPartyIllustration,
} from './eleganza-illustrations';
import { EleganzaCountdown } from './eleganza-countdown';
import { EleganzaRsvp } from './eleganza-rsvp';
import { buildEleganzaContent } from './eleganza-utils';
import { useScrollReveal } from './use-scroll-reveal';

function RevealSection({
  children,
  className = '',
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const { ref, visible } = useScrollReveal<HTMLElement>();
  return (
    <section ref={ref} id={id} className={`elg-section ${className} ${visible ? 'is-visible' : ''}`}>
      {children}
    </section>
  );
}

function MapButton({ href }: { href: string | null }) {
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="elg-btn-outline">
      View map
    </a>
  );
}

interface EleganzaContentProps {
  token: string;
  invitation: PublicInvitation;
}

export function EleganzaContent({ token, invitation }: EleganzaContentProps) {
  const c = buildEleganzaContent(invitation);
  const venueImg = c.coverUrl || c.galleryUrls[0];
  const lakesideImg = c.galleryUrls[1] || c.galleryUrls[0] || c.coverUrl;

  const defaultProgram = [
    { time: '5:30 PM', label: 'Welcome' },
    { time: '6:00 PM', label: 'Ceremony' },
    { time: '7:00 PM', label: 'Cocktail' },
    { time: '9:00 PM', label: 'Dinner' },
    { time: '11:30 PM', label: 'Dancing' },
  ];
  const program = c.program.length > 0 ? c.program : defaultProgram;

  return (
    <article className="elg-scroll">
      {/* 1. Hero oval frame */}
      <RevealSection className="elg-hero">
        <div className="elg-hero-frame">
          <OvalFloralFrame className="elg-hero-frame-svg" />
          <div className="elg-hero-inner">
            <h1 className="elg-couple-name">{c.name1}</h1>
            <span className="elg-amp">&</span>
            <h1 className="elg-couple-name">{c.name2}</h1>
            <p className="elg-date-upper">{c.dateUpper}</p>
            <p className="elg-location-upper">{c.locationLine}</p>
          </div>
        </div>
      </RevealSection>

      {/* 2. Countdown */}
      {c.targetDate && <EleganzaCountdown target={c.targetDate} />}

      {/* 3. When & Where */}
      <RevealSection className="elg-when-where">
        <TempleIllustration className="w-full max-w-[280px] mx-auto mb-6 rounded-sm" />
        <h2 className="elg-serif-title italic">When &amp; Where</h2>
        <p className="elg-section-sub">CEREMONY AND CELEBRATION</p>
        <div className="elg-details-stack">
          <p className="elg-serif-italic text-lg">{c.venue}</p>
          {c.address && <p className="elg-body-sm">{c.address}</p>}
          <p className="elg-body-sm">{c.dateLong}</p>
          <p className="elg-body-sm">Ceremony at {c.ceremonyTime}</p>
        </div>
        <MapButton href={c.mapUrl} />
        <VenueWatercolor
          src={venueImg}
          className="elg-venue-img w-full max-w-md mx-auto mt-8 rounded-sm"
        />
      </RevealSection>

      {/* 4. Our Venue */}
      <RevealSection className="elg-venue">
        <h2 className="elg-serif-title">Our Venue</h2>
        <p className="elg-serif-italic text-xl mt-2">{c.venue}</p>
        <p className="elg-section-sub mt-3">{c.locationLine}</p>
        <p className="elg-body-text mt-6 max-w-md mx-auto">{c.venueDescription}</p>
        <div className="mt-6">
          <MapButton href={c.mapUrl} />
        </div>
      </RevealSection>

      {/* 5. The Celebrations */}
      <RevealSection className="elg-celebrations">
        <VenueWatercolor
          src={lakesideImg}
          className="elg-venue-img w-full max-w-lg mx-auto mb-8 rounded-sm"
        />
        <h2 className="elg-serif-title">The Celebrations</h2>
        <p className="elg-section-sub">A CELEBRATION OF LOVE</p>
        <div className="elg-details-stack mt-4">
          <p className="elg-serif-italic">{c.venue}</p>
          <p className="elg-body-sm">Lakeside Ceremony</p>
          <p className="elg-body-sm">Followed by an Italian dinner on the terrace</p>
          <p className="elg-body-sm">{c.dateLong}</p>
          <p className="elg-body-sm">{c.ceremonyTime}</p>
        </div>
        <div className="mt-6">
          <MapButton href={c.mapUrl} />
        </div>
      </RevealSection>

      {/* 6. Dress Code */}
      <RevealSection className="elg-dress">
        <FloralCrown className="w-40 mx-auto mb-4" />
        <h2 className="elg-serif-title">Dress Code</h2>
        <p className="elg-serif-italic text-xl mt-4">{c.dressCode}</p>
        <ul className="elg-dress-list">
          {c.dressDetails.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <WeddingPartyIllustration className="w-full max-w-lg mx-auto mt-8 rounded-sm" />
        <p className="elg-micro-label mt-6">Italian Garden Formal</p>
      </RevealSection>

      {/* 7. Programme */}
      <RevealSection className="elg-programme">
        <h2 className="elg-serif-title">Programme</h2>
        <div className="elg-timeline">
          {program.map((item, i) => (
            <div key={`${item.time}-${item.label}`} className="elg-timeline-row">
              <div className="elg-timeline-icon">
                <ProgramIcon type={item.label} />
              </div>
              <div className="elg-timeline-line" aria-hidden={i === program.length - 1} />
              <div className="elg-timeline-text">
                {item.time && <span className="elg-timeline-time">{item.time}</span>}
                <span className="elg-serif-italic">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </RevealSection>

      {/* 8. Gifts */}
      <RevealSection className="elg-gifts">
        <FloralCrown className="w-44 mx-auto mb-4" />
        <h2 className="elg-serif-title italic">Gifts</h2>
        <p className="elg-section-sub mt-3">A THOUGHTFUL GESTURE</p>
        <p className="elg-body-text mt-6 max-w-md mx-auto">{c.giftText}</p>
        <VaseMedallion className="w-28 mx-auto mt-8" />
        {c.giftRegistry && (
          <p className="elg-gift-registry mt-6">{c.giftRegistry}</p>
        )}
      </RevealSection>

      {/* 9. RSVP */}
      <EleganzaRsvp token={token} invitation={invitation} rsvpDeadlineLabel={c.rsvpDeadline} />

      {/* 10. Footer */}
      <footer className="elg-footer">
        <FloralBorder className="elg-floral-rule w-full max-w-[200px] mx-auto mb-4 opacity-50" />
        <p className="elg-footer-text">KSW Studio · Invitation Eleganza</p>
      </footer>
    </article>
  );
}
