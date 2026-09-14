import type { InvitationTemplateKey } from '@/lib/invitation-types';

export interface InvitationTemplatePreview {
  gradient: string;
  accent: string;
  border: string;
}

export interface InvitationTemplateCatalogItem {
  key: InvitationTemplateKey;
  label: string;
  shortLabel: string;
  description: string;
  features: string[];
  demoPath: string;
  /** Proposé au client lors de la souscription. */
  clientSelectable: boolean;
  preview: InvitationTemplatePreview;
  supportsMusic?: boolean;
  supportsScratch?: boolean;
}

/** Modèles d'expérience — catalogue officiel KSW Studio. */
export const INVITATION_TEMPLATE_CATALOG: InvitationTemplateCatalogItem[] = [
  {
    key: 'save-the-date',
    label: 'Save the Date',
    shortLabel: 'Enveloppe & grattage',
    description:
      'Expérience interactive mobile : enveloppe animée, carte à gratter, compte à rebours et musique d\'ambiance.',
    features: ['Enveloppe animée', 'Carte à gratter', 'Countdown', 'Calendrier .ics', 'Musique'],
    demoPath: '/invitation/demo/save-the-date',
    clientSelectable: true,
    preview: {
      gradient: 'from-[#e8eefc] to-[#dce6fb]',
      accent: 'bg-[#33436b]',
      border: 'border-[#7a89b0]/50',
    },
    supportsMusic: true,
    supportsScratch: true,
  },
  {
    key: 'invitation-digitale',
    label: 'Invitation digitale',
    shortLabel: 'Élégante & complète',
    description:
      'Page d\'invitation raffinée avec photo hero, programme, galerie et formulaire RSVP intégré.',
    features: ['Photo hero', 'Programme', 'Galerie', 'RSVP complet', 'Infos pratiques'],
    demoPath: '/invitation/demo/invitation-digitale',
    clientSelectable: true,
    preview: {
      gradient: 'from-stone-950 via-zinc-900 to-amber-950/60',
      accent: 'bg-amber-400',
      border: 'border-amber-500/40',
    },
  },
];

/** Thèmes historiques — conservés pour les invitations existantes (admin uniquement). */
export const LEGACY_TEMPLATE_CATALOG: InvitationTemplateCatalogItem[] = [
  {
    key: 'elegant',
    label: 'Élégant',
    shortLabel: 'Thème classique',
    description: 'Thème sombre doré (anciennes invitations).',
    features: [],
    demoPath: '',
    clientSelectable: false,
    preview: {
      gradient: 'from-zinc-900 to-zinc-950',
      accent: 'bg-amber-400',
      border: 'border-primary/30',
    },
  },
  {
    key: 'modern',
    label: 'Moderne',
    shortLabel: 'Thème classique',
    description: 'Thème indigo contemporain.',
    features: [],
    demoPath: '',
    clientSelectable: false,
    preview: {
      gradient: 'from-slate-900 to-indigo-950',
      accent: 'bg-sky-400',
      border: 'border-sky-400/40',
    },
  },
  {
    key: 'minimal',
    label: 'Minimaliste',
    shortLabel: 'Thème classique',
    description: 'Thème épuré noir et blanc.',
    features: [],
    demoPath: '',
    clientSelectable: false,
    preview: {
      gradient: 'from-zinc-900 to-zinc-900',
      accent: 'bg-zinc-100',
      border: 'border-zinc-600',
    },
  },
  {
    key: 'romantic',
    label: 'Romantique',
    shortLabel: 'Thème classique',
    description: 'Thème rose et serif.',
    features: [],
    demoPath: '',
    clientSelectable: false,
    preview: {
      gradient: 'from-rose-950/80 to-zinc-950',
      accent: 'bg-rose-300',
      border: 'border-rose-400/40',
    },
  },
  {
    key: 'premium',
    label: 'Premium',
    shortLabel: 'Thème classique',
    description: 'Thème noir et or.',
    features: [],
    demoPath: '',
    clientSelectable: false,
    preview: {
      gradient: 'from-black to-amber-950/40',
      accent: 'bg-amber-300',
      border: 'border-amber-500/50',
    },
  },
  {
    key: 'classic',
    label: 'Classique',
    shortLabel: 'Thème classique',
    description: 'Thème pierre et serif.',
    features: [],
    demoPath: '',
    clientSelectable: false,
    preview: {
      gradient: 'from-stone-900 to-zinc-950',
      accent: 'bg-stone-200',
      border: 'border-stone-500/40',
    },
  },
];

export const CLIENT_TEMPLATE_CATALOG = INVITATION_TEMPLATE_CATALOG.filter((t) => t.clientSelectable);

export const DEFAULT_CLIENT_TEMPLATE: InvitationTemplateKey = 'save-the-date';

export function getTemplateCatalogItem(key: string): InvitationTemplateCatalogItem | undefined {
  return (
    INVITATION_TEMPLATE_CATALOG.find((t) => t.key === key) ||
    LEGACY_TEMPLATE_CATALOG.find((t) => t.key === key)
  );
}

export function isClientSelectableTemplate(key: string): boolean {
  return CLIENT_TEMPLATE_CATALOG.some((t) => t.key === key);
}

export function isSaveTheDateTemplate(key: string): boolean {
  return key === 'save-the-date';
}

export function isDigitalInvitationTemplate(key: string): boolean {
  return key === 'invitation-digitale';
}

export function isExperienceTemplate(key: string): boolean {
  return isSaveTheDateTemplate(key) || isDigitalInvitationTemplate(key);
}
