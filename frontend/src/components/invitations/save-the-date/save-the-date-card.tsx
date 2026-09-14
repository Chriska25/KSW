'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { ScratchReveal } from './scratch-reveal';
import {
  STD_COPY,
  buildIcsFile,
  countdownParts,
  downloadIcs,
  formatSaveTheDateLabel,
  parseEventDate,
} from './save-the-date-utils';
import { useSaveTheDateMusic } from './use-save-the-date-music';

interface SaveTheDateCardProps {
  coupleNames: string;
  eventDate: string;
  eventTime?: string;
  venue?: string;
  description?: string;
  photoSrc: string;
  musicUrl?: string;
  scratchDone: boolean;
  onScratchRevealed: () => void;
  onRsvpClick?: () => void;
}

export function SaveTheDateCard({
  coupleNames,
  eventDate,
  eventTime,
  venue,
  description,
  photoSrc,
  musicUrl,
  scratchDone,
  onScratchRevealed,
  onRsvpClick,
}: SaveTheDateCardProps) {
  const [lang, setLang] = useState<'fr' | 'en'>('fr');
  const { playing: musicOn, toggle: toggleMusic, available: musicAvailable } = useSaveTheDateMusic(musicUrl);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  const copy = STD_COPY[lang];
  const targetDate = useMemo(() => parseEventDate(eventDate, eventTime || '15:00'), [eventDate, eventTime]);
  const [countdown, setCountdown] = useState(() =>
    targetDate ? countdownParts(targetDate) : { days: 0, hours: 0, mins: 0 }
  );

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  useEffect(() => {
    const delays = [200, 450, 700, 950, 1200, 1450, 1700];
    delays.forEach((ms, i) => {
      setTimeout(() => setStep(i + 1), ms);
    });
  }, []);

  useEffect(() => {
    if (!targetDate) return;
    setCountdown(countdownParts(targetDate));
    const id = setInterval(() => setCountdown(countdownParts(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const handleCalendar = () => {
    if (!targetDate) return;
    const ics = buildIcsFile({
      title: copy.icsTitle(coupleNames),
      start: targetDate,
      description: description || copy.icsDescription(coupleNames),
      location: venue,
    });
    downloadIcs(ics, `save-the-date-${coupleNames.replace(/\s+/g, '-').toLowerCase()}.ics`);
  };

  return (
    <div className={`std-card-scene${visible ? ' std-visible' : ''}`}>
      <article className="std-card">
        <div className="std-card-frame" aria-hidden />

        <div className="std-card-toolbar">
          <div className="std-lang-toggle">
            <button type="button" className={lang === 'fr' ? 'std-active' : ''} onClick={() => setLang('fr')}>
              FR
            </button>
            <span>/</span>
            <button type="button" className={lang === 'en' ? 'std-active' : ''} onClick={() => setLang('en')}>
              EN
            </button>
          </div>
          {musicAvailable ? (
            <button
              type="button"
              className={`std-icon-btn${musicOn ? ' std-icon-btn--active' : ''}`}
              aria-label={musicOn ? copy.musicOff : copy.musicOn}
              aria-pressed={musicOn}
              onClick={() => void toggleMusic()}
            >
              {musicOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 opacity-50" />}
            </button>
          ) : (
            <span className="std-icon-btn std-icon-btn--disabled" title={copy.musicUnavailable} aria-hidden>
              <VolumeX className="h-4 w-4 opacity-25" />
            </span>
          )}
        </div>

        <p className={`std-reveal-item std-eyebrow${step >= 1 ? ' std-show' : ''}`}>{copy.eyebrow}</p>
        <h1 className={`std-reveal-item std-couple-title std-serif${step >= 2 ? ' std-show' : ''}`}>
          {coupleNames}
        </h1>
        <p className={`std-reveal-item std-date-label${step >= 3 ? ' std-show' : ''}`}>
          {formatSaveTheDateLabel(eventDate, lang)}
        </p>

        <div className={`std-reveal-item${step >= 4 ? ' std-show' : ''}`}>
          <ScratchReveal
            photoSrc={photoSrc}
            photoAlt={coupleNames}
            hintLabel={copy.scratch}
            initiallyRevealed={scratchDone}
            onRevealed={onScratchRevealed}
          />
        </div>

        <div className={`std-reveal-item std-countdown${step >= 5 ? ' std-show' : ''}`}>
          {(['days', 'hours', 'mins'] as const).map((key) => (
            <div key={key}>
              <div className="std-countdown-num std-serif">{countdown[key]}</div>
              <div className="std-countdown-label">
                {key === 'days' ? copy.days : key === 'hours' ? copy.hours : copy.mins}
              </div>
            </div>
          ))}
        </div>

        <div className={`std-reveal-item${step >= 6 ? ' std-show' : ''}`}>
          <button type="button" className="std-cta" onClick={handleCalendar}>
            {copy.calendar}
          </button>
        </div>

        {onRsvpClick && (
          <button
            type="button"
            className={`std-rsvp-link std-reveal-item${step >= 7 ? ' std-show' : ''}`}
            onClick={onRsvpClick}
          >
            {copy.rsvp} ↓
          </button>
        )}

        <p className={`std-footer std-reveal-item${step >= 7 ? ' std-show' : ''}`}>{copy.footer}</p>
      </article>
    </div>
  );
}
