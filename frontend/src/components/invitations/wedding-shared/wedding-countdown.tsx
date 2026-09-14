'use client';

import React, { useEffect, useState } from 'react';
import { countdownParts } from './wedding-invitation-data';

interface WeddingCountdownProps {
  target: Date;
  classPrefix: string;
  label?: string;
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function WeddingCountdown({ target, classPrefix, label = 'Compte à rebours' }: WeddingCountdownProps) {
  const [parts, setParts] = useState(() => countdownParts(target));

  useEffect(() => {
    const tick = () => setParts(countdownParts(target));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const cols = [
    { label: 'Jours', value: String(parts.days) },
    { label: 'Heures', value: pad(parts.hours) },
    { label: 'Min', value: pad(parts.minutes) },
    { label: 'Sec', value: pad(parts.seconds) },
  ];

  return (
    <div className={`${classPrefix}-countdown`}>
      <p className={`${classPrefix}-micro`}>{label}</p>
      <div className={`${classPrefix}-countdown-grid`}>
        {cols.map((c) => (
          <div key={c.label} className={`${classPrefix}-countdown-item`}>
            <span className={`${classPrefix}-countdown-num`}>{c.value}</span>
            <span className={`${classPrefix}-micro`}>{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
