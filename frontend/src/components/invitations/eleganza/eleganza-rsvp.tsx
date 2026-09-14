'use client';

import React, { useMemo, useState } from 'react';
import type { PublicInvitation, GuestResponse } from '@/lib/invitation-types';
import { normalizePracticalInfo } from '@/lib/invitation-types';
import { submitPublicRsvp } from '@/lib/invitation-public-api';
import { getApiErrorMessage } from '@/lib/api-error';
import { isRsvpFormOpen } from '@/lib/invitation-utils';
import { FloralCrown } from './eleganza-illustrations';
import { useScrollReveal } from './use-scroll-reveal';

interface EleganzaRsvpProps {
  token: string;
  invitation: PublicInvitation;
  rsvpDeadlineLabel: string;
}

export function EleganzaRsvp({ token, invitation, rsvpDeadlineLabel }: EleganzaRsvpProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>();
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
      setError('The RSVP form is closed.');
      return;
    }
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (invitation.phoneRequired && !phone.trim()) {
      setError('Phone number is required.');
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
      setError(getApiErrorMessage(err, 'Unable to submit your response.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section ref={ref} id="elg-rsvp" className={`elg-section elg-rsvp ${visible ? 'is-visible' : ''}`}>
      <FloralCrown className="w-48 mx-auto mb-4" />
      <h2 className="elg-serif-title">RSVP</h2>
      {rsvpDeadlineLabel && (
        <p className="elg-body-sm text-center mt-3">
          Kindly reply before the {rsvpDeadlineLabel}
        </p>
      )}

      {confirmed ? (
        <div className="elg-rsvp-success">
          <p className="elg-serif-italic text-lg">Thank you</p>
          <p className="elg-body-sm mt-2">Your response has been received with gratitude.</p>
        </div>
      ) : !formOpen ? (
        <p className="elg-body-sm text-center mt-6 opacity-70">RSVP is now closed.</p>
      ) : (
        <form onSubmit={(e) => void handleSubmit(e)} className="elg-rsvp-form">
          <label className="elg-field">
            <span className="elg-field-label">Full name</span>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="elg-input"
              autoComplete="name"
            />
          </label>

          {invitation.phoneRequired && (
            <label className="elg-field">
              <span className="elg-field-label">Phone</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="elg-input"
                autoComplete="tel"
              />
            </label>
          )}

          <fieldset className="elg-field">
            <span className="elg-field-label">Will you attend?</span>
            <div className="elg-radio-row">
              {(['yes', 'no'] as const).map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`elg-radio-btn ${response === val ? 'is-selected' : ''}`}
                  onClick={() => setResponse(val)}
                >
                  {val === 'yes' ? 'Yes' : 'No'}
                </button>
              ))}
            </div>
          </fieldset>

          {response === 'yes' && (
            <label className="elg-field">
              <span className="elg-field-label">Dietary needs</span>
              <input
                type="text"
                value={dietary}
                onChange={(e) => setDietary(e.target.value)}
                className="elg-input"
                placeholder="Optional"
              />
            </label>
          )}

          {error && <p className="elg-error">{error}</p>}

          <button type="submit" className="elg-btn-outline" disabled={submitting}>
            {submitting ? 'Sending…' : 'Send'}
          </button>
        </form>
      )}
    </section>
  );
}
