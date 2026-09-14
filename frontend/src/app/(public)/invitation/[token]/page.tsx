'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { LoadingState } from '@/components/common/loading-state';
import { ErrorState } from '@/components/common/error-state';
import { EleganzaExperience } from '@/components/invitations/eleganza/eleganza-experience';
import { PrestigeExperience } from '@/components/invitations/prestige/prestige-experience';
import { RomanceExperience } from '@/components/invitations/romance/romance-experience';
import { SaveTheDateExperience } from '@/components/invitations/save-the-date/save-the-date-experience';
import { PublicInvitationView } from '@/components/invitations/public-invitation-view';
import { fetchPublicInvitation } from '@/lib/invitation-public-api';
import type { PublicInvitation } from '@/lib/invitation-types';
import {
  isDigitalInvitationTemplate,
  isPrestigeTemplate,
  isRomanceTemplate,
  isSaveTheDateTemplate,
} from '@/lib/invitation-types';
import { getApiErrorMessage } from '@/lib/api-error';

export default function PublicInvitationPage() {
  const params = useParams();
  const token = String(params?.token || '');
  const [invitation, setInvitation] = useState<PublicInvitation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) return;
    fetchPublicInvitation(token)
      .then(setInvitation)
      .catch((err) => setError(getApiErrorMessage(err, 'Invitation introuvable ou lien désactivé.')))
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) {
    return <LoadingState message="Chargement de l'invitation…" />;
  }

  if (error || !invitation) {
    return (
      <div className="min-h-screen bg-surface-muted flex items-center justify-center p-6">
        <ErrorState title="Invitation indisponible" message={error || 'Lien invalide.'} />
      </div>
    );
  }

  if (isSaveTheDateTemplate(invitation.templateKey)) {
    return <SaveTheDateExperience token={token} invitation={invitation} />;
  }

  if (isDigitalInvitationTemplate(invitation.templateKey)) {
    return <EleganzaExperience token={token} invitation={invitation} />;
  }

  if (isRomanceTemplate(invitation.templateKey)) {
    return <RomanceExperience token={token} invitation={invitation} />;
  }

  if (isPrestigeTemplate(invitation.templateKey)) {
    return <PrestigeExperience token={token} invitation={invitation} />;
  }

  return <PublicInvitationView token={token} invitation={invitation} />;
}
