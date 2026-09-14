'use client';

import React, { useMemo, useState } from 'react';
import type { PublicInvitation, GuestResponse } from '@/lib/invitation-types';
import { normalizePracticalInfo } from '@/lib/invitation-types';
import { submitPublicRsvp } from '@/lib/invitation-public-api';
import { getApiErrorMessage } from '@/lib/api-error';
import { isRsvpFormOpen } from '@/lib/invitation-utils';

interface WeddingRsvpProps {
  token: string;
  invitation: PublicInvitation;
  classPrefix: string;
  rsvpDeadline?: string;
}

export function WeddingRsvp({ token, invitation, classPrefix, rsvpDeadline }: WeddingRsvpProps) {
  const [fullName, setFullName] = useState('');
  const [response, setResponse] = useState<GuestResponse>('yes');
  const [dietary, setDietary] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const practical = useMemo(
    () => normalizePracticalInfo(invitation.practicalInfo || invitation.customization?.practicalInfo),
    [invitation]
  );

  const formOpen = useMemo(
    () => isRsvpFormOpen(invitation.rsvpDeadline || practical.rsvpDeadline, invitation.rsvpFormOpen),
    [invitation, practical.rsvpDeadline]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!formOpen) {
      setError('Le formulaire RSVP est fermé.');
      return;
    }
    if (!fullName.trim()) {
      setError('Indiquez votre nom complet.');
      return;
    }
    if (invitation.phoneRequired && !phone.trim()) {
      setError('Le téléphone est obligatoire.');
      return;
    }
    setSubmitting(true);
    try {
      await submitPublicRsvp(token, {
        fullName: fullName.trim(),
        phone: phone.trim() || undefined,
        response,
        guestCount: 1,
        message: dietary.trim() || undefined,
        preferences: dietary.trim() ? { other: dietary.trim() } : undefined,
      });
      setConfirmed(true);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Envoi impossible.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="wedding-rsvp" className={`${classPrefix}-section ${classPrefix}-rsvp`}>
      <h2 className={`${classPrefix}-title`}>RSVP</h2>
      {rsvpDeadline && (
        <p className={`${classPrefix}-body-sm`}>Merci de répondre avant le {rsvpDeadline}</p>
      )}

      {confirmed ? (
        <div className={`${classPrefix}-rsvp-success`}>
          <p className={`${classPrefix}-title-sm`}>Merci !</p>
          <p className={`${classPrefix}-body-sm`}>Votre réponse a bien été enregistrée.</p>
        </div>
      ) : !formOpen ? (
        <p className={`${classPrefix}-body-sm`}>Les RSVP sont clos.</p>
      ) : (
        <form onSubmit={(e) => void handleSubmit(e)} className={`${classPrefix}-rsvp-form`}>
          <label className={`${classPrefix}-field`}>
            <span>Nom complet</span>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} className={`${classPrefix}-input`} />
          </label>
          {invitation.phoneRequired && (
            <label className={`${classPrefix}-field`}>
              <span>Téléphone</span>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} className={`${classPrefix}-input`} type="tel" />
            </label>
          )}
          <div className={`${classPrefix}-field`}>
            <span>Serez-vous présent(e) ?</span>
            <div className={`${classPrefix}-radio-row`}>
              {(['yes', 'no'] as const).map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`${classPrefix}-radio ${response === val ? 'is-on' : ''}`}
                  onClick={() => setResponse(val)}
                >
                  {val === 'yes' ? 'Oui' : 'Non'}
                </button>
              ))}
            </div>
          </div>
          {response === 'yes' && (
            <label className={`${classPrefix}-field`}>
              <span>Régime alimentaire</span>
              <input value={dietary} onChange={(e) => setDietary(e.target.value)} className={`${classPrefix}-input`} placeholder="Optionnel" />
            </label>
          )}
          {error && <p className={`${classPrefix}-error`}>{error}</p>}
          <button type="submit" className={`${classPrefix}-btn`} disabled={submitting}>
            {submitting ? 'Envoi…' : 'Envoyer'}
          </button>
        </form>
      )}
    </section>
  );
}
