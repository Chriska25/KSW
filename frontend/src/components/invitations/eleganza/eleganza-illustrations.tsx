import React from 'react';

/** Placeholders SVG — remplacer par /public/invitations/eleganza/*.svg ou images */

export function FloralBorder({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 80" className={className} aria-hidden fill="none">
      <path
        d="M20 40 Q100 10 200 40 T380 40"
        stroke="#c9a88a"
        strokeWidth="0.8"
        opacity="0.7"
      />
      <ellipse cx="80" cy="32" rx="14" ry="10" fill="#eccfd6" opacity="0.8" />
      <ellipse cx="120" cy="28" rx="10" ry="8" fill="#f3e4e8" />
      <ellipse cx="320" cy="32" rx="14" ry="10" fill="#eccfd6" opacity="0.8" />
      <path d="M60 45 Q65 25 75 40" stroke="#7d8f6f" strokeWidth="1.2" />
      <path d="M340 45 Q335 25 325 40" stroke="#7d8f6f" strokeWidth="1.2" />
    </svg>
  );
}

export function OvalFloralFrame({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 420" className={className} aria-hidden>
      <ellipse cx="160" cy="210" rx="130" ry="175" fill="none" stroke="#c9a88a" strokeWidth="1.5" />
      <ellipse cx="160" cy="210" rx="118" ry="163" fill="none" stroke="#c9a88a" strokeWidth="0.6" opacity="0.6" />
      <circle cx="55" cy="120" r="12" fill="#eccfd6" opacity="0.85" />
      <circle cx="265" cy="120" r="10" fill="#f3e4e8" />
      <circle cx="45" cy="280" r="9" fill="#eccfd6" opacity="0.7" />
      <circle cx="275" cy="290" r="11" fill="#f3e4e8" />
      <path d="M30 200 Q20 160 40 140" stroke="#7d8f6f" strokeWidth="1.5" fill="none" />
      <path d="M290 200 Q300 160 280 140" stroke="#7d8f6f" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function DoorBotanicalPanel({ side }: { side: 'left' | 'right' }) {
  const mirror = side === 'right' ? 'scaleX(-1)' : undefined;
  return (
    <svg
      viewBox="0 0 200 800"
      className="elg-door-panel-svg"
      aria-hidden
      style={{ transform: mirror }}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="200" height="800" fill="#f3e4e8" />
      <rect x="8" y="8" width="184" height="784" fill="none" stroke="#c9a88a" strokeWidth="0.8" opacity="0.5" />
      <ellipse cx="100" cy="180" rx="45" ry="35" fill="#eccfd6" opacity="0.9" />
      <ellipse cx="70" cy="200" rx="25" ry="20" fill="#f3e4e8" />
      <ellipse cx="130" cy="195" rx="28" ry="22" fill="#eccfd6" opacity="0.8" />
      <path d="M20 400 Q40 350 60 420 Q80 480 30 520" stroke="#7d8f6f" strokeWidth="2" fill="none" />
      <path d="M180 400 Q160 350 140 420 Q120 480 170 520" stroke="#7d8f6f" strokeWidth="2" fill="none" />
      <circle cx="100" cy="600" r="30" fill="#eccfd6" opacity="0.75" />
      <ellipse cx="100" cy="720" rx="50" ry="35" fill="#f3e4e8" />
      <path d="M15 50 L185 50 M15 750 L185 750" stroke="#c9a88a" strokeWidth="0.6" opacity="0.4" />
    </svg>
  );
}

export function TempleIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 200" className={className} aria-hidden>
      <rect width="280" height="200" fill="#faf5f0" rx="4" />
      <path d="M40 160 L140 60 L240 160 Z" fill="none" stroke="#5a6b4f" strokeWidth="1.5" />
      <rect x="90" y="120" width="100" height="40" fill="#eccfd6" opacity="0.5" />
      <ellipse cx="70" cy="170" rx="20" ry="35" fill="#7d8f6f" opacity="0.4" />
      <ellipse cx="210" cy="170" rx="20" ry="35" fill="#7d8f6f" opacity="0.4" />
      <path d="M20 170 Q140 140 260 170" stroke="#7d8f6f" strokeWidth="1" fill="none" opacity="0.5" />
    </svg>
  );
}

export function VenueWatercolor({ className = '', src }: { className?: string; src?: string }) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt="" className={className} loading="lazy" />
    );
  }
  return (
    <svg viewBox="0 0 360 220" className={className} aria-hidden>
      <rect width="360" height="220" fill="#faf5f0" />
      <rect x="80" y="80" width="200" height="90" fill="#eccfd6" opacity="0.6" rx="2" />
      <path d="M0 180 Q90 160 180 175 T360 180 L360 220 L0 220 Z" fill="#7d8f6f" opacity="0.25" />
      <ellipse cx="300" cy="150" rx="40" ry="25" fill="#c9d8e8" opacity="0.5" />
      <path d="M40 200 L120 120 L200 200" fill="none" stroke="#5a6b4f" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

export function WeddingPartyIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 180" className={className} aria-hidden>
      <rect width="360" height="180" fill="#faf5f0" />
      {[60, 120, 180, 240, 300].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={130} rx={12} ry={35} fill={i % 2 ? '#eccfd6' : '#5a6b4f'} opacity={i % 2 ? 0.7 : 0.35} />
          <circle cx={x} cy={85} r={10} fill="#f3e4e8" />
        </g>
      ))}
      <ellipse cx="30" cy="150" rx="15" ry="40" fill="#7d8f6f" opacity="0.3" />
      <ellipse cx="330" cy="150" rx="15" ry="40" fill="#7d8f6f" opacity="0.3" />
    </svg>
  );
}

export function FloralCrown({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 60" className={className} aria-hidden>
      <path d="M10 35 Q50 5 100 20 T190 35" stroke="#7d8f6f" strokeWidth="1.2" fill="none" />
      <circle cx="50" cy="22" r="8" fill="#eccfd6" />
      <circle cx="100" cy="15" r="10" fill="#f3e4e8" />
      <circle cx="150" cy="22" r="8" fill="#eccfd6" />
    </svg>
  );
}

export function ProgramIcon({ type }: { type: string }) {
  const icons: Record<string, React.ReactNode> = {
    welcome: <circle cx="12" cy="12" r="8" fill="#eccfd6" />,
    ceremony: <path d="M4 20 L12 4 L20 20 Z" fill="none" stroke="#7d8f6f" strokeWidth="1.5" />,
    cocktail: <ellipse cx="12" cy="14" rx="6" ry="8" fill="#eccfd6" />,
    dinner: <circle cx="12" cy="12" r="9" fill="none" stroke="#c9a88a" strokeWidth="1" />,
    dancing: <path d="M6 18 Q12 6 18 18" stroke="#7d8f6f" strokeWidth="1.5" fill="none" />,
    default: <circle cx="12" cy="12" r="6" fill="#f3e4e8" />,
  };
  const key = type.toLowerCase();
  const match =
    Object.keys(icons).find((k) => key.includes(k)) || 'default';
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
      {icons[match]}
    </svg>
  );
}

export function VaseMedallion({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 140" className={className} aria-hidden>
      <ellipse cx="60" cy="70" rx="55" ry="65" fill="none" stroke="#c9a88a" strokeWidth="1" />
      <path d="M45 90 L50 60 L70 60 L75 90 Q60 100 45 90" fill="#eccfd6" opacity="0.8" />
      <circle cx="55" cy="52" r="8" fill="#f3e4e8" />
      <circle cx="65" cy="48" r="6" fill="#eccfd6" />
    </svg>
  );
}
