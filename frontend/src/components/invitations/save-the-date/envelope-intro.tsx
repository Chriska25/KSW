'use client';

import React, { useState } from 'react';

interface EnvelopeIntroProps {
  initials: string;
  tapLabel: string;
  onOpen: () => void;
}

export function EnvelopeIntro({ initials, tapLabel, onOpen }: EnvelopeIntroProps) {
  const [opening, setOpening] = useState(false);
  const [exiting, setExiting] = useState(false);

  const handleTap = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => setExiting(true), 700);
    setTimeout(onOpen, 1200);
  };

  return (
    <div
      className={`std-envelope-scene${exiting ? ' std-envelope-exit' : ''}`}
      role="button"
      tabIndex={0}
      onClick={handleTap}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTap();
        }
      }}
      aria-label={tapLabel}
    >
      <div className={`std-envelope-wrap${opening ? ' std-opening' : ''}`}>
        <div className="std-envelope">
          <div className="std-envelope-back" />
          <div className="std-envelope-body">
            <span className="std-envelope-initials std-serif">{initials}</span>
          </div>
          <div className="std-envelope-flap" />
        </div>
      </div>
      {!opening && <p className="std-tap-hint">{tapLabel}</p>}
    </div>
  );
}
