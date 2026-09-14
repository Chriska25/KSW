import type { PublicInvitation } from '@/lib/invitation-types';
import { normalizePracticalInfo } from '@/lib/invitation-types';
import { formatDisplayDate } from '@/lib/invitation-utils';

export function splitCoupleNames(names: string): [string, string] {
  const parts = names
    .split(/[&+,/]| et /i)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length >= 2) return [parts[0], parts[1]];
  const words = names.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return [words[0], words.slice(1).join(' ')];
  return [names.trim() || 'Nom', ''];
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

export function formatWeddingDateLong(dateIso: string, locale = 'fr-FR'): string {
  const d = parseEventDate(dateIso);
  if (!d) return dateIso;
  return d.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

export function countdownParts(target: Date): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

export function mapLink(invitation: PublicInvitation): string | null {
  if (invitation.mapLat != null && invitation.mapLng != null) {
    return `https://www.google.com/maps?q=${invitation.mapLat},${invitation.mapLng}`;
  }
  const q = invitation.address || invitation.venue;
  if (q) return `https://www.google.com/maps?q=${encodeURIComponent(q)}`;
  return null;
}

export interface WeddingInvitationData {
  name1: string;
  name2: string;
  dateLong: string;
  venue: string;
  address: string;
  eventTime: string;
  description: string;
  dressCode: string;
  heroPhoto: string;
  secondaryPhoto: string;
  program: { time: string; label: string }[];
  rsvpDeadline: string;
  mapUrl: string | null;
  targetDate: Date | null;
  musicUrl?: string;
}

export function buildWeddingInvitationData(invitation: PublicInvitation): WeddingInvitationData {
  const [name1, name2] = splitCoupleNames(invitation.organizerNames);
  const practical = normalizePracticalInfo(
    invitation.practicalInfo || invitation.customization?.practicalInfo
  );
  const gallery = invitation.galleryUrls || [];
  const heroPhoto =
    invitation.coverUrl?.trim() ||
    invitation.customization?.eleganzaVenuePhotoUrl?.trim() ||
    gallery[0]?.trim() ||
    '';
  const secondaryPhoto = gallery[1]?.trim() || gallery[0]?.trim() || heroPhoto;

  const program =
    invitation.program?.filter((p) => p.label?.trim()).map((p) => ({
      time: p.time?.trim() || '',
      label: p.label!.trim(),
    })) || [];

  return {
    name1,
    name2,
    dateLong: formatWeddingDateLong(invitation.eventDate),
    venue: invitation.venue || practical.ceremonyVenue || '',
    address: invitation.address || '',
    eventTime: invitation.eventTime || practical.ceremonyTime || '',
    description:
      invitation.description?.trim() ||
      'Nous avons hâte de partager ce moment unique entourés de ceux que nous aimons.',
    dressCode: invitation.dressCode?.trim() || '',
    heroPhoto,
    secondaryPhoto,
    program,
    rsvpDeadline: practical.rsvpDeadline ? formatDisplayDate(practical.rsvpDeadline) : '',
    mapUrl: mapLink(invitation),
    targetDate: parseEventDate(invitation.eventDate, invitation.eventTime),
    musicUrl: invitation.customization?.musicUrl,
  };
}
