import type { PublicInvitation } from '@/lib/invitation-types';
import { normalizePracticalInfo } from '@/lib/invitation-types';
import { formatDisplayDate } from '@/lib/invitation-utils';

export const ELEGANZA_COLORS = {
  blush: '#f3e4e8',
  blushDark: '#eccfd6',
  cream: '#faf5f0',
  sage: '#7d8f6f',
  sageDark: '#5a6b4f',
  gold: '#c9a88a',
  ink: '#4a4a42',
} as const;

export function eleganzaStorageKey(token: string): string {
  return `ksw-eleganza-doors-${token}`;
}

export function readDoorsOpened(token: string): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(eleganzaStorageKey(token)) === '1';
}

export function markDoorsOpened(token: string): void {
  localStorage.setItem(eleganzaStorageKey(token), '1');
}

/** "Sophie & Antoine" → ["Sophie", "Antoine"] */
export function splitCoupleNames(names: string): [string, string] {
  const parts = names
    .split(/[&+,/]| et /i)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length >= 2) return [parts[0], parts[1]];
  const words = names.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return [words[0], words.slice(1).join(' ')];
  return [names.trim() || 'Name', ''];
}

export function parseEventDate(dateIso: string, time?: string): Date | null {
  if (!dateIso) return null;
  const base = dateIso.includes('T') ? dateIso : `${dateIso}T00:00:00`;
  const d = new Date(base);
  if (Number.isNaN(d.getTime())) return null;
  if (time) {
    const match = time.match(/(\d{1,2})[:h](\d{2})?/i);
    if (match) d.setHours(parseInt(match[1], 10), parseInt(match[2] || '0', 10), 0, 0);
  }
  return d;
}

export function formatEleganzaDateUpper(dateIso: string): string {
  const d = parseEventDate(dateIso);
  if (!d) return dateIso.toUpperCase();
  return d
    .toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    .toUpperCase();
}

export function formatEleganzaDateLong(dateIso: string): string {
  const d = parseEventDate(dateIso);
  if (!d) return dateIso;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export function countdownWithSeconds(target: Date): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  const diff = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { days, hours, minutes, seconds };
}

export function mapLink(invitation: PublicInvitation): string | null {
  if (invitation.mapLat != null && invitation.mapLng != null) {
    return `https://www.google.com/maps?q=${invitation.mapLat},${invitation.mapLng}`;
  }
  const q = invitation.address || invitation.venue;
  if (q) return `https://www.google.com/maps?q=${encodeURIComponent(q)}`;
  return null;
}

export interface EleganzaContent {
  name1: string;
  name2: string;
  dateUpper: string;
  dateLong: string;
  locationLine: string;
  venue: string;
  address: string;
  ceremonyTime: string;
  venueDescription: string;
  dressCode: string;
  dressDetails: string[];
  giftText: string;
  giftRegistry: string;
  rsvpDeadline: string;
  program: { time: string; label: string }[];
  coverUrl: string;
  galleryUrls: string[];
  mapUrl: string | null;
  targetDate: Date | null;
}

export function buildEleganzaContent(invitation: PublicInvitation): EleganzaContent {
  const [name1, name2] = splitCoupleNames(invitation.organizerNames);
  const practical = normalizePracticalInfo(
    invitation.practicalInfo || invitation.customization?.practicalInfo
  );
  const venue = invitation.venue || practical.ceremonyVenue || practical.receptionVenue || '';
  const address = invitation.address || '';
  const locationLine = [venue, address].filter(Boolean).join(' · ').toUpperCase() || 'LOCATION TBA';
  const ceremonyTime =
    invitation.eventTime || practical.ceremonyTime || practical.receptionTime || '5:00 PM';

  const dressLines = invitation.dressCode
    ? invitation.dressCode.split(/[,;|]/).map((s) => s.trim().toUpperCase()).filter(Boolean)
    : ['LONG GOWNS AND TUXEDOS', 'SOFT GARDEN TONES', 'PLEASE AVOID WHITE'];

  const program =
    invitation.program?.filter((p) => p.label?.trim()).map((p) => ({
      time: p.time?.trim() || '',
      label: p.label!.trim(),
    })) || [];

  const giftRegistry = practical.giftRegistry?.trim() || '';
  const giftText =
    invitation.extraInfo?.trim() ||
    'Your presence is the greatest gift. If you wish to contribute to our new life together, we leave our details here.';

  const custom = invitation.customization;
  const gallery = invitation.galleryUrls || [];
  const venuePhoto =
    custom?.eleganzaVenuePhotoUrl?.trim() ||
    invitation.coverUrl?.trim() ||
    gallery[0]?.trim() ||
    '';
  const celebrationPhoto =
    custom?.eleganzaCelebrationPhotoUrl?.trim() ||
    gallery[1]?.trim() ||
    gallery[0]?.trim() ||
    invitation.coverUrl?.trim() ||
    '';

  return {
    name1,
    name2,
    dateUpper: formatEleganzaDateUpper(invitation.eventDate),
    dateLong: formatEleganzaDateLong(invitation.eventDate),
    locationLine,
    venue: venue || 'Our Venue',
    address,
    ceremonyTime,
    venueDescription:
      invitation.description?.trim() ||
      'A timeless celebration surrounded by gardens, architecture and the warmth of those we love most.',
    dressCode: invitation.dressCode?.split(/[,;|]/)[0]?.trim() || 'Tuscan Garden Black Tie',
    dressDetails: dressLines,
    giftText,
    giftRegistry,
    rsvpDeadline: practical.rsvpDeadline
      ? formatDisplayDate(practical.rsvpDeadline)
      : '',
    program,
    coverUrl: venuePhoto,
    galleryUrls: celebrationPhoto ? [celebrationPhoto, ...gallery.filter((u) => u !== celebrationPhoto)] : gallery,
    mapUrl: mapLink(invitation),
    targetDate: parseEventDate(invitation.eventDate, invitation.eventTime),
  };
}
