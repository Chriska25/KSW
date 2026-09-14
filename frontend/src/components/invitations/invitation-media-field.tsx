'use client';

import React, { useRef } from 'react';
import { ImagePlus, Loader2, X } from 'lucide-react';
import { isLocalDataUrl } from '@/lib/invitation-local-media';

interface InvitationMediaFieldProps {
  label: string;
  hint?: string;
  value: string;
  uploading?: boolean;
  onPickFile: (file: File) => void | Promise<void>;
  onUrlChange: (url: string) => void;
  onClear: () => void;
}

export function InvitationMediaField({
  label,
  hint,
  value,
  uploading,
  onPickFile,
  onUrlChange,
  onClear,
}: InvitationMediaFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="text-muted-foreground text-xs">{label}</label>
        {isLocalDataUrl(value) && (
          <span className="text-[10px] text-emerald-400/90 uppercase tracking-wide">Enregistré en local</span>
        )}
      </div>

      {value ? (
        <div className="relative rounded-lg overflow-hidden border border-border bg-surface-muted h-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={onClear}
            className="absolute top-2 right-2 p-1 rounded-full bg-black/50 text-white hover:bg-black/70"
            aria-label="Supprimer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="w-full h-28 rounded-lg border border-dashed border-border bg-surface-muted/50 flex flex-col items-center justify-center gap-1 text-muted-foreground hover:border-zinc-500 transition-colors disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              <ImagePlus className="h-5 w-5" />
              <span className="text-[10px]">Téléverser ou enregistrer en local</span>
            </>
          )}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) void onPickFile(file);
        }}
      />

      <input
        type="url"
        value={isLocalDataUrl(value) ? '' : value}
        onChange={(e) => onUrlChange(e.target.value)}
        placeholder="https://… ou fichier ci-dessus"
        className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2 text-foreground text-xs"
      />

      {hint && <p className="text-[10px] text-muted-foreground leading-relaxed">{hint}</p>}
    </div>
  );
}
