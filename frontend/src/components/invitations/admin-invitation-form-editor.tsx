'use client';

import React, { useEffect, useState } from 'react';
import { Loader2, Save, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { updateAdminInvitation } from '@/lib/admin-invitations-api';
import type { ElectronicInvitation, InvitationEventType, InvitationProgramItem, InvitationPracticalInfo, InvitationServiceOptions, InvitationTemplateKey } from '@/lib/invitation-types';
import {
  EVENT_TYPE_OPTIONS,
  createDefaultServiceOptions,
  isDigitalInvitationTemplate,
  isPrestigeTemplate,
  isRomanceTemplate,
  isSaveTheDateTemplate,
  normalizePracticalInfo,
  normalizeServiceOptions,
} from '@/lib/invitation-types';
import { InvitationProgramEditor } from '@/components/invitations/invitation-program-editor';
import { InvitationTemplatePicker } from '@/components/invitations/invitation-template-picker';
import { InvitationMediaField } from '@/components/invitations/invitation-media-field';
import { InvitationPracticalFields } from '@/components/invitations/invitation-practical-fields';
import { InvitationServiceOptionsEditor } from '@/components/invitations/invitation-service-options-editor';
import { getApiErrorMessage } from '@/lib/api-error';
import {
  getDefaultTemplateForEvent,
  isTemplateAllowedForEvent,
} from '@/lib/invitation-template-catalog';
import {
  clearInvitationImageLocally,
  storeInvitationImageLocally,
} from '@/lib/invitation-local-media';
import { uploadGuestInvitationImage } from '@/lib/client-invitations-api';

interface AdminInvitationFormEditorProps {
  invitation: ElectronicInvitation;
  onUpdated: (inv: ElectronicInvitation) => void;
  onToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

interface FormState {
  eventType: InvitationEventType;
  organizerNames: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  address: string;
  description: string;
  contact: string;
  dressCode: string;
  extraInfo: string;
  program: InvitationProgramItem[];
  templateKey: InvitationTemplateKey;
  primaryColor: string;
  scratchImageUrl: string;
  musicUrl: string;
  eleganzaVenuePhotoUrl: string;
  eleganzaCelebrationPhotoUrl: string;
  phoneRequired: boolean;
  practicalInfo: InvitationPracticalInfo;
  serviceOptions: InvitationServiceOptions;
}

function invitationToFormState(inv: ElectronicInvitation): FormState {
  return {
    eventType: inv.eventType,
    organizerNames: inv.organizerNames || '',
    eventDate: inv.eventDate || '',
    eventTime: inv.eventTime || '',
    venue: inv.venue || '',
    address: inv.address || '',
    description: inv.description || '',
    contact: inv.contact || '',
    dressCode: inv.dressCode || '',
    extraInfo: inv.extraInfo || '',
    program: inv.program || [],
    templateKey: inv.templateKey || 'elegant',
    primaryColor: inv.customization?.primaryColor || '',
    scratchImageUrl: inv.customization?.scratchImageUrl || '',
    musicUrl: inv.customization?.musicUrl || '',
    eleganzaVenuePhotoUrl: inv.customization?.eleganzaVenuePhotoUrl || '',
    eleganzaCelebrationPhotoUrl: inv.customization?.eleganzaCelebrationPhotoUrl || '',
    phoneRequired: Boolean(inv.phoneRequired),
    practicalInfo: normalizePracticalInfo(inv.customization?.practicalInfo),
    serviceOptions: normalizeServiceOptions(inv.customization?.serviceOptions ?? createDefaultServiceOptions()),
  };
}

function stripEmptyPractical(info: InvitationPracticalInfo): InvitationPracticalInfo | undefined {
  const out: InvitationPracticalInfo = {};
  for (const [key, value] of Object.entries(info)) {
    if (typeof value === 'string' && value.trim()) {
      (out as Record<string, string>)[key as keyof InvitationPracticalInfo] = value.trim();
    } else if (key === 'invitedGuestNames' && Array.isArray(value) && value.length > 0) {
      out.invitedGuestNames = value.map((n) => String(n).trim()).filter(Boolean);
    } else if (key === 'restrictRsvpToGuestList' && value === true) {
      out.restrictRsvpToGuestList = true;
    }
  }
  if (!Object.keys(out).length) return undefined;
  return out;
}

function formStateToPatch(state: FormState): Partial<ElectronicInvitation> {
  const program = state.program.filter((p) => p.label?.trim());
  const practicalInfo = stripEmptyPractical(state.practicalInfo);

  return {
    eventType: state.eventType,
    organizerNames: state.organizerNames.trim(),
    eventDate: state.eventDate,
    eventTime: state.eventTime || undefined,
    venue: state.venue || undefined,
    address: state.address || undefined,
    description: state.description || undefined,
    contact: state.contact || undefined,
    dressCode: state.dressCode || undefined,
    extraInfo: state.extraInfo || undefined,
    program,
    templateKey: state.templateKey,
    phoneRequired: state.phoneRequired,
    customization: {
      serviceOptions: state.serviceOptions,
      ...(practicalInfo ? { practicalInfo } : {}),
      ...(state.primaryColor.trim() ? { primaryColor: state.primaryColor.trim() } : {}),
      ...(state.scratchImageUrl.trim() ? { scratchImageUrl: state.scratchImageUrl.trim() } : {}),
      ...(state.musicUrl.trim() ? { musicUrl: state.musicUrl.trim() } : {}),
      ...(state.eleganzaVenuePhotoUrl.trim()
        ? { eleganzaVenuePhotoUrl: state.eleganzaVenuePhotoUrl.trim() }
        : {}),
      ...(state.eleganzaCelebrationPhotoUrl.trim()
        ? { eleganzaCelebrationPhotoUrl: state.eleganzaCelebrationPhotoUrl.trim() }
        : {}),
    },
  };
}

export function AdminInvitationFormEditor({
  invitation,
  onUpdated,
  onToast,
}: AdminInvitationFormEditorProps) {
  const [open, setOpen] = useState(true);
  const [form, setForm] = useState<FormState>(() => invitationToFormState(invitation));
  const [mediaUploading, setMediaUploading] = useState<string | null>(null);
  const mediaScope = `admin-${invitation.id}`;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(invitationToFormState(invitation));
    setError('');
  }, [invitation.id, invitation.updatedAt]);

  const patch = (partial: Partial<FormState>) => setForm((prev) => ({ ...prev, ...partial }));

  const handleAdminPhoto = async (
    file: File,
    field: 'scratchImageUrl' | 'eleganzaVenuePhotoUrl' | 'eleganzaCelebrationPhotoUrl'
  ) => {
    setMediaUploading(field);
    try {
      let url: string;
      try {
        url = await uploadGuestInvitationImage(file);
      } catch {
        url = await storeInvitationImageLocally(mediaScope, field, file);
        onToast('Photo enregistrée en local sur cet appareil', 'info');
      }
      patch({ [field]: url });
    } catch (err: unknown) {
      onToast(getApiErrorMessage(err, 'Import photo impossible.'), 'error');
    } finally {
      setMediaUploading(null);
    }
  };

  const handleReset = () => {
    setForm(invitationToFormState(invitation));
    setError('');
    onToast('Modifications annulées', 'info');
  };

  const handleSave = async () => {
    if (!form.organizerNames.trim() || !form.eventDate.trim()) {
      setError('Organisateur(s) et date sont obligatoires.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const updated = await updateAdminInvitation(invitation.id, formStateToPatch(form));
      onUpdated({ ...invitation, ...updated });
      onToast('Invitation mise à jour', 'success');
    } catch (err: unknown) {
      const msg = getApiErrorMessage(err, 'Enregistrement impossible.');
      setError(msg);
      onToast(msg, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-surface-muted/40 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-surface-muted/50 transition-colors"
      >
        <div>
          <p className="text-foreground font-semibold text-sm">Contenu & formulaire invitation</p>
          <p className="text-muted-foreground text-xs mt-0.5">Modifier textes, programme, options RSVP et infos pratiques.</p>
        </div>
        {open ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-5 border-t border-border/80 pt-4 text-sm">
          <Section title="Événement">
            <div className="grid sm:grid-cols-2 gap-3">
              <Field label="Type">
                <select
                  value={form.eventType}
                  onChange={(e) => {
                    const eventType = e.target.value as InvitationEventType;
                    const partial: Partial<FormState> = { eventType };
                    if (!isTemplateAllowedForEvent(form.templateKey, eventType)) {
                      partial.templateKey = getDefaultTemplateForEvent(eventType);
                    }
                    patch(partial);
                  }}
                  className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2 text-foreground text-sm"
                >
                  {EVENT_TYPE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </Field>
              <Field label="Organisateur(s) *">
                <Input value={form.organizerNames} onChange={(e) => patch({ organizerNames: e.target.value })} className="bg-surface-muted" />
              </Field>
              <Field label="Date *">
                <Input type="date" value={form.eventDate} onChange={(e) => patch({ eventDate: e.target.value })} className="bg-surface-muted" />
              </Field>
              <Field label="Heure">
                <Input type="time" value={form.eventTime} onChange={(e) => patch({ eventTime: e.target.value })} className="bg-surface-muted" />
              </Field>
              <Field label="Lieu">
                <Input value={form.venue} onChange={(e) => patch({ venue: e.target.value })} className="bg-surface-muted" />
              </Field>
              <Field label="Adresse">
                <Input value={form.address} onChange={(e) => patch({ address: e.target.value })} className="bg-surface-muted" />
              </Field>
            </div>
          </Section>

          <Section title="Programme">
            <InvitationProgramEditor value={form.program} onChange={(program) => patch({ program })} />
          </Section>

          <Section title="Textes & contact">
            <div className="space-y-3">
              <Field label="Message / description">
                <textarea
                  value={form.description}
                  onChange={(e) => patch({ description: e.target.value })}
                  rows={3}
                  className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2 text-foreground text-sm resize-none"
                />
              </Field>
              <div className="grid sm:grid-cols-2 gap-3">
                <Field label="Contact">
                  <Input value={form.contact} onChange={(e) => patch({ contact: e.target.value })} className="bg-surface-muted" />
                </Field>
                <Field label="Dress code">
                  <Input value={form.dressCode} onChange={(e) => patch({ dressCode: e.target.value })} className="bg-surface-muted" />
                </Field>
              </div>
              <Field label="Informations complémentaires">
                <textarea
                  value={form.extraInfo}
                  onChange={(e) => patch({ extraInfo: e.target.value })}
                  rows={2}
                  className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2 text-foreground text-sm resize-none"
                />
              </Field>
            </div>
          </Section>

          <Section title="Modèle d'invitation">
            <InvitationTemplatePicker
              variant="admin"
              eventType={form.eventType}
              value={form.templateKey}
              onChange={(templateKey) => patch({ templateKey })}
              primaryColor={form.primaryColor || '#d4af37'}
              onPrimaryColorChange={(primaryColor) => patch({ primaryColor })}
            />
            {isSaveTheDateTemplate(form.templateKey) && (
              <div className="mt-4 space-y-3 rounded-lg border border-[#7a89b0]/30 bg-[#eef2fb]/50 p-4">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Options du modèle <strong className="text-foreground">Save the Date</strong> (enveloppe + carte à gratter).
                </p>
                <InvitationMediaField
                  label="Photo sous la zone à gratter"
                  hint="Révélée après grattage — téléversement serveur ou enregistrement local (~2 Mo max)."
                  value={form.scratchImageUrl}
                  uploading={mediaUploading === 'scratchImageUrl'}
                  onPickFile={(f) => void handleAdminPhoto(f, 'scratchImageUrl')}
                  onUrlChange={(url) => patch({ scratchImageUrl: url })}
                  onClear={() => {
                    clearInvitationImageLocally(mediaScope, 'scratchImageUrl');
                    patch({ scratchImageUrl: '' });
                  }}
                />
                <Field label="Musique d'ambiance (URL MP3/M4A, HTTPS)">
                  <Input
                    value={form.musicUrl}
                    onChange={(e) => patch({ musicUrl: e.target.value })}
                    placeholder="https://votre-cdn.com/musique-mariage.mp3"
                    className="bg-surface-muted text-xs"
                  />
                  <p className="text-[10px] text-muted-foreground mt-1.5">
                    L&apos;invité active la lecture via l&apos;icône volume (lecture au clic, boucle douce).
                  </p>
                </Field>
              </div>
            )}
            {(isRomanceTemplate(form.templateKey) || isPrestigeTemplate(form.templateKey)) && (
              <div className="mt-4 space-y-3 rounded-lg border border-border bg-surface-muted/30 p-4">
                <p className="text-xs text-muted-foreground">
                  Options <strong className="text-foreground">{form.templateKey === 'invitation-romance' ? 'Romance' : 'Prestige'}</strong> — photo hero via couverture.
                </p>
                <Field label="Musique d'ambiance (URL MP3/M4A, HTTPS)">
                  <Input
                    value={form.musicUrl}
                    onChange={(e) => patch({ musicUrl: e.target.value })}
                    placeholder="https://votre-cdn.com/musique.mp3"
                    className="bg-surface-muted text-xs"
                  />
                </Field>
              </div>
            )}
            {isDigitalInvitationTemplate(form.templateKey) && (
              <div className="mt-4 space-y-4 rounded-lg border border-[#c9a88a]/40 bg-[#faf5f0]/10 p-4">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Options du modèle <strong className="text-foreground">Eleganza</strong> — photos des sections et musique d&apos;ambiance.
                </p>
                <InvitationMediaField
                  label="Photo lieu (When & Where / Our Venue)"
                  hint="JPG/PNG — téléversement serveur ou enregistrement local (~2 Mo max)."
                  value={form.eleganzaVenuePhotoUrl}
                  uploading={mediaUploading === 'eleganzaVenuePhotoUrl'}
                  onPickFile={(f) => void handleAdminPhoto(f, 'eleganzaVenuePhotoUrl')}
                  onUrlChange={(url) => patch({ eleganzaVenuePhotoUrl: url })}
                  onClear={() => {
                    clearInvitationImageLocally(mediaScope, 'eleganzaVenuePhotoUrl');
                    patch({ eleganzaVenuePhotoUrl: '' });
                  }}
                />
                <InvitationMediaField
                  label="Photo célébrations (The Celebrations)"
                  value={form.eleganzaCelebrationPhotoUrl}
                  uploading={mediaUploading === 'eleganzaCelebrationPhotoUrl'}
                  onPickFile={(f) => void handleAdminPhoto(f, 'eleganzaCelebrationPhotoUrl')}
                  onUrlChange={(url) => patch({ eleganzaCelebrationPhotoUrl: url })}
                  onClear={() => {
                    clearInvitationImageLocally(mediaScope, 'eleganzaCelebrationPhotoUrl');
                    patch({ eleganzaCelebrationPhotoUrl: '' });
                  }}
                />
                <Field label="Musique d'ambiance (URL MP3/M4A, HTTPS)">
                  <Input
                    value={form.musicUrl}
                    onChange={(e) => patch({ musicUrl: e.target.value })}
                    placeholder="https://votre-cdn.com/musique-mariage.mp3"
                    className="bg-surface-muted text-xs"
                  />
                  <p className="text-[10px] text-muted-foreground mt-1.5">
                    L&apos;invité active la lecture via l&apos;icône volume (préférence mémorisée en local).
                  </p>
                </Field>
              </div>
            )}
          </Section>

          <Section title="Infos pratiques & RSVP">
            <InvitationPracticalFields
              invitationId={invitation.id}
              value={form.practicalInfo}
              onChange={(practicalInfo) => patch({ practicalInfo })}
              phoneRequired={form.phoneRequired}
              onPhoneRequiredChange={(phoneRequired) => patch({ phoneRequired })}
              onServerImported={onUpdated}
              onToast={onToast}
            />
          </Section>

          <Section title="Repas, boissons & options invités">
            <InvitationServiceOptionsEditor
              value={form.serviceOptions}
              onChange={(serviceOptions) => patch({ serviceOptions })}
            />
          </Section>

          {error && <p className="text-rose-400 text-xs">{error}</p>}

          <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
            <Button type="button" variant="primary" size="sm" disabled={saving} onClick={() => void handleSave()}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : <Save className="h-4 w-4 mr-1" />}
              Enregistrer les modifications
            </Button>
            <Button type="button" variant="outline" size="sm" disabled={saving} onClick={handleReset}>
              <RotateCcw className="h-4 w-4 mr-1" /> Annuler
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <p className="text-primary/90 text-[10px] font-semibold uppercase tracking-[0.2em]">{title}</p>
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-muted-foreground text-xs block mb-1">{label}</label>
      {children}
    </div>
  );
}
