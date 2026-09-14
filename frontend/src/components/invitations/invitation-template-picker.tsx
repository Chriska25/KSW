'use client';

import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import type { InvitationEventType, InvitationTemplateKey } from '@/lib/invitation-types';
import {
  CLIENT_TEMPLATE_CATALOG,
  getClientPickerTemplates,
  getTemplateCatalogItem,
  LEGACY_TEMPLATE_CATALOG,
} from '@/lib/invitation-template-catalog';
import { cn } from '@/lib/utils';

interface InvitationTemplatePickerProps {
  value: InvitationTemplateKey;
  onChange: (value: InvitationTemplateKey) => void;
  eventType?: InvitationEventType;
  primaryColor?: string;
  onPrimaryColorChange?: (color: string) => void;
  /** client = modèles selon l'événement ; admin = modèles + thèmes legacy */
  variant?: 'client' | 'admin';
}

function TemplateCard({
  selected,
  label,
  shortLabel,
  description,
  features,
  demoPath,
  preview,
  onSelect,
}: {
  selected: boolean;
  label: string;
  shortLabel?: string;
  description?: string;
  features?: string[];
  demoPath?: string;
  preview: { gradient: string; accent: string; border: string };
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        'rounded-xl border p-4 text-left transition-all w-full',
        selected ? `${preview.border} ring-2 ring-amber-400/30 bg-surface-muted/40` : 'border-border hover:border-zinc-600'
      )}
    >
      <div className={cn('h-20 rounded-lg bg-gradient-to-br mb-3 relative overflow-hidden', preview.gradient)}>
        <div className={cn('absolute bottom-3 left-3 h-2 w-10 rounded-full', preview.accent)} />
        <div className="absolute bottom-3 left-3 ml-12 h-1.5 w-16 rounded-full bg-zinc-700/80" />
        <div className="absolute top-3 right-3 h-1 w-8 rounded-full bg-white/20" />
      </div>
      <div className="space-y-1">
        <span className={cn('text-sm font-semibold block', selected ? 'text-primary' : 'text-foreground')}>
          {label}
        </span>
        {shortLabel && <span className="text-[11px] text-muted-foreground block">{shortLabel}</span>}
        {description && <p className="text-xs text-muted-foreground leading-relaxed pt-1">{description}</p>}
      </div>
      {features && features.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-1">
          {features.slice(0, 4).map((f) => (
            <li
              key={f}
              className="text-[10px] px-1.5 py-0.5 rounded-md bg-surface-muted border border-border text-muted-foreground"
            >
              {f}
            </li>
          ))}
        </ul>
      )}
      {demoPath && (
        <Link
          href={demoPath}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="mt-3 inline-flex items-center gap-1 text-[11px] text-primary hover:underline"
        >
          Voir la démo <ExternalLink className="h-3 w-3" />
        </Link>
      )}
    </button>
  );
}

export function InvitationTemplatePicker({
  value,
  onChange,
  eventType = 'mariage',
  primaryColor,
  onPrimaryColorChange,
  variant = 'client',
}: InvitationTemplatePickerProps) {
  const current = getTemplateCatalogItem(value);
  const legacySelected = LEGACY_TEMPLATE_CATALOG.some((t) => t.key === value);
  const isWedding = eventType === 'mariage';
  const primaryTemplates =
    variant === 'client'
      ? getClientPickerTemplates(eventType)
      : isWedding
        ? CLIENT_TEMPLATE_CATALOG
        : LEGACY_TEMPLATE_CATALOG;
  const showLegacySection = variant === 'admin' && isWedding;

  return (
    <div className="space-y-4">
      <div>
        <p className="text-zinc-200 font-medium text-sm">Modèle d&apos;invitation</p>
        <p className="text-muted-foreground text-xs mt-0.5">
          {variant === 'client' && isWedding
            ? 'Modèles mariage — 4 expériences au choix.'
            : variant === 'client'
              ? 'Thèmes classiques pour votre type d\'événement.'
              : 'Modèles mariage (si type Mariage) ou thèmes legacy.'}
        </p>
      </div>

      {!isWedding && variant === 'client' && (
        <p className="text-xs text-amber-200/80 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2">
          Les modèles <strong>Save the Date</strong> et <strong>Eleganza</strong> sont réservés aux mariages.
        </p>
      )}

      <div
        className={cn(
          'grid gap-3',
          primaryTemplates.length <= 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'
        )}
      >
        {primaryTemplates.map((item) => (
          <TemplateCard
            key={item.key}
            selected={value === item.key}
            label={item.label}
            shortLabel={item.shortLabel}
            description={item.description}
            features={item.features}
            demoPath={item.demoPath}
            preview={item.preview}
            onSelect={() => onChange(item.key)}
          />
        ))}
      </div>

      {showLegacySection && (
        <details className="rounded-lg border border-border/60 bg-surface-muted/30 p-3" open={legacySelected}>
          <summary className="text-xs font-medium text-muted-foreground cursor-pointer select-none">
            Thèmes classiques (legacy)
          </summary>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-3">
            {LEGACY_TEMPLATE_CATALOG.map((item) => (
              <TemplateCard
                key={item.key}
                selected={value === item.key}
                label={item.label}
                preview={item.preview}
                onSelect={() => onChange(item.key)}
              />
            ))}
          </div>
        </details>
      )}

      {onPrimaryColorChange && current && !current.supportsScratch && (
        <div>
          <label className="text-muted-foreground text-xs block mb-1.5">Couleur d&apos;accent (optionnel)</label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={primaryColor || '#d4af37'}
              onChange={(e) => onPrimaryColorChange(e.target.value)}
              className="h-10 w-14 rounded-lg border border-border bg-surface-muted cursor-pointer"
            />
            <span className="text-muted-foreground text-xs">Titres et éléments mis en valeur sur l&apos;invitation.</span>
          </div>
        </div>
      )}
    </div>
  );
}
