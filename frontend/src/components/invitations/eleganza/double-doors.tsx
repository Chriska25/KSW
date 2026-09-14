'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { DoorBotanicalPanel } from './eleganza-illustrations';
import { markDoorsOpened } from './eleganza-utils';

interface DoubleDoorsProps {
  token: string;
  initiallyOpen: boolean;
  onOpen: () => void;
}

const OPEN_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
const SWIPE_THRESHOLD = 0.35;

export function DoubleDoors({ token, initiallyOpen, onOpen }: DoubleDoorsProps) {
  const [progress, setProgress] = useState(initiallyOpen ? 1 : 0);
  const [opening, setOpening] = useState(false);
  const [done, setDone] = useState(initiallyOpen);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startProgress = useRef(0);
  const progressRef = useRef(progress);
  const raf = useRef<number | null>(null);

  progressRef.current = progress;

  const finishOpen = useCallback(() => {
    setOpening(true);
    setProgress(1);
    markDoorsOpened(token);
    window.setTimeout(() => {
      setDone(true);
      onOpen();
    }, 900);
  }, [onOpen, token]);

  const setProgressClamped = useCallback((value: number) => {
    setProgress(Math.max(0, Math.min(1, value)));
  }, []);

  const handlePointerDown = (clientX: number) => {
    if (opening || done) return;
    dragging.current = true;
    startX.current = clientX;
    startProgress.current = progress;
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragging.current || opening || done) return;
      const delta = e.clientX - startX.current;
      const width = window.innerWidth || 360;
      const next = startProgress.current + delta / (width * 0.85);
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => setProgressClamped(next));
    };
    const onUp = () => {
      if (!dragging.current || opening || done) return;
      dragging.current = false;
      if (progressRef.current >= SWIPE_THRESHOLD) {
        finishOpen();
      } else {
        setProgress(0);
      }
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [done, finishOpen, opening, setProgressClamped]);

  if (done) return null;

  const leftX = -progress * 100;
  const rightX = progress * 100;
  const ribbonOpacity = Math.max(0, 1 - progress * 2.5);

  return (
    <div
      className="elg-doors-root"
      role="dialog"
      aria-label="Open invitation"
      onPointerDown={(e) => handlePointerDown(e.clientX)}
      onClick={() => {
        if (!dragging.current && progress < 0.05) finishOpen();
      }}
    >
      <div
        className="elg-door elg-door--left"
        style={{
          transform: `translateX(${leftX}%)`,
          transition: opening ? `transform 0.9s ${OPEN_EASING}` : dragging.current ? 'none' : 'transform 0.35s ease-out',
        }}
      >
        <DoorBotanicalPanel side="left" />
      </div>
      <div
        className="elg-door elg-door--right"
        style={{
          transform: `translateX(${rightX}%)`,
          transition: opening ? `transform 0.9s ${OPEN_EASING}` : dragging.current ? 'none' : 'transform 0.35s ease-out',
        }}
      >
        <DoorBotanicalPanel side="right" />
      </div>

      <div className="elg-ribbon" style={{ opacity: ribbonOpacity, pointerEvents: progress > 0.1 ? 'none' : 'auto' }}>
        <div className="elg-ribbon-bow" aria-hidden />
        <div className="elg-ribbon-straps" aria-hidden />
      </div>

      <p className="elg-doors-hint" style={{ opacity: ribbonOpacity }}>
        Swipe or tap to open
      </p>

      <button
        type="button"
        className="elg-skip-btn"
        onClick={(e) => {
          e.stopPropagation();
          finishOpen();
        }}
      >
        Skip
      </button>
    </div>
  );
}
