/** Utilitaires save-the-date — dates, ICS, persistance, initiales */

export type StdLang = 'fr' | 'en';

export const STD_COLORS = {
  bg: '#e8eefc',
  bgCard: '#eef2fb',
  bgDeep: '#dce6fb',
  navy: '#33436b',
  navyMid: '#4a5b85',
  muted: '#7a89b0',
} as const;

export function stdStorageKey(token: string, suffix: 'envelope' | 'scratch'): string {
  return `ksw-std-${suffix}-${token}`;
}

export function readStdProgress(token: string): { envelopeOpened: boolean; scratchDone: boolean } {
  if (typeof window === 'undefined') {
    return { envelopeOpened: false, scratchDone: false };
  }
  return {
    envelopeOpened: localStorage.getItem(stdStorageKey(token, 'envelope')) === '1',
    scratchDone: localStorage.getItem(stdStorageKey(token, 'scratch')) === '1',
  };
}

export function markStdProgress(token: string, suffix: 'envelope' | 'scratch'): void {
  localStorage.setItem(stdStorageKey(token, suffix), '1');
}

/** "Clara & Hugo" → "C & H" */
export function coupleInitials(names: string): string {
  const parts = names
    .split(/[&+,/]| et /i)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0].charAt(0).toUpperCase()} & ${parts[1].charAt(0).toUpperCase()}`;
  }
  const words = names.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0].charAt(0).toUpperCase()} & ${words[words.length - 1].charAt(0).toUpperCase()}`;
  }
  return names.slice(0, 3).toUpperCase() || '♥';
}

export function formatSaveTheDateLabel(dateIso: string, locale: StdLang = 'fr'): string {
  const d = parseEventDate(dateIso);
  if (!d) return dateIso;
  const loc = locale === 'fr' ? 'fr-FR' : 'en-GB';
  return d
    .toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' })
    .toUpperCase();
}

export function parseEventDate(dateIso: string, time?: string): Date | null {
  if (!dateIso) return null;
  const base = dateIso.includes('T') ? dateIso : `${dateIso}T00:00:00`;
  const d = new Date(base);
  if (Number.isNaN(d.getTime())) return null;
  if (time) {
    const match = time.match(/(\d{1,2})[:h](\d{2})?/i);
    if (match) {
      d.setHours(parseInt(match[1], 10), parseInt(match[2] || '0', 10), 0, 0);
    }
  }
  return d;
}

export function countdownParts(target: Date): { days: number; hours: number; mins: number } {
  const diff = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  return { days, hours, mins };
}

function padIcs(n: number): string {
  return String(n).padStart(2, '0');
}

function toIcsUtc(d: Date): string {
  return (
    `${d.getUTCFullYear()}${padIcs(d.getUTCMonth() + 1)}${padIcs(d.getUTCDate())}` +
    `T${padIcs(d.getUTCHours())}${padIcs(d.getUTCMinutes())}${padIcs(d.getUTCSeconds())}Z`
  );
}

export function buildIcsFile(options: {
  title: string;
  start: Date;
  durationHours?: number;
  description?: string;
  location?: string;
}): string {
  const end = new Date(options.start.getTime() + (options.durationHours ?? 4) * 60 * 60 * 1000);
  const desc = (options.description || '').replace(/\n/g, '\\n');
  const loc = (options.location || '').replace(/,/g, '\\,');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KSW Studio//Save The Date//FR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@kswstudio.fr`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(options.start)}`,
    `DTEND:${toIcsUtc(end)}`,
    `SUMMARY:${options.title}`,
    desc ? `DESCRIPTION:${desc}` : '',
    loc ? `LOCATION:${loc}` : '',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
    .filter(Boolean)
    .join('\r\n');
}

export function downloadIcs(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const STD_COPY: Record<
  StdLang,
  {
    eyebrow: string;
    tapOpen: string;
    scratch: string;
    days: string;
    hours: string;
    mins: string;
    calendar: string;
    rsvp: string;
    footer: string;
    musicOn: string;
    musicOff: string;
    musicUnavailable: string;
    icsTitle: (names: string) => string;
    icsDescription: (names: string) => string;
  }
> = {
  fr: {
    eyebrow: 'NOUS NOUS MARIONS',
    tapOpen: 'APPUYEZ POUR OUVRIR',
    scratch: 'GRATTEZ ICI',
    days: 'JOURS',
    hours: 'HEURES',
    mins: 'MIN',
    calendar: 'AJOUTER AU CALENDRIER',
    rsvp: 'CONFIRMER SA PRÉSENCE',
    footer: 'Créé avec amour par KSW Studio',
    musicOn: 'Activer la musique',
    musicOff: 'Couper la musique',
    musicUnavailable: 'Aucune musique configurée',
    icsTitle: (names) => `Mariage ${names}`,
    icsDescription: (names) => `Save the date — ${names}`,
  },
  en: {
    eyebrow: 'WE ARE GETTING MARRIED',
    tapOpen: 'TAP TO OPEN',
    scratch: 'SCRATCH HERE',
    days: 'DAYS',
    hours: 'HOURS',
    mins: 'MINS',
    calendar: 'ADD TO CALENDAR',
    rsvp: 'RSVP',
    footer: 'Made with love by KSW Studio',
    musicOn: 'Play music',
    musicOff: 'Mute music',
    musicUnavailable: 'No music configured',
    icsTitle: (names) => `Wedding ${names}`,
    icsDescription: (names) => `Save the date — ${names}`,
  },
};
