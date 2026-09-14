import React from 'react';

/** Plein écran au-dessus du header/footer du site public */
export default function InvitationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain">
      {children}
    </div>
  );
}
