'use client';

import React, { useEffect, useState } from 'react';
import { FloralBorder } from './eleganza-illustrations';
import { countdownWithSeconds } from './eleganza-utils';
import { useScrollReveal } from './use-scroll-reveal';

interface EleganzaCountdownProps {
  target: Date;
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function EleganzaCountdown({ target }: EleganzaCountdownProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>();
  const [parts, setParts] = useState(() => countdownWithSeconds(target));

  useEffect(() => {
    const tick = () => setParts(countdownWithSeconds(target));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const cols = [
    { label: 'DAYS', value: parts.days },
    { label: 'HOURS', value: parts.hours },
    { label: 'MINUTES', value: parts.minutes },
    { label: 'SECONDS', value: parts.seconds },
  ];

  return (
    <section ref={ref} className={`elg-section elg-countdown ${visible ? 'is-visible' : ''}`}>
      <FloralBorder className="elg-floral-rule w-full max-w-xs mx-auto" />
      <p className="elg-micro-label mt-6">COUNTING THE DAYS</p>
      <div className="elg-countdown-grid">
        {cols.map((col) => (
          <div key={col.label} className="elg-countdown-col">
            <span className="elg-countdown-num">{col.label === 'DAYS' ? col.value : pad(col.value)}</span>
            <span className="elg-micro-label">{col.label}</span>
          </div>
        ))}
      </div>
      <FloralBorder className="elg-floral-rule w-full max-w-xs mx-auto mt-6" />
    </section>
  );
}
