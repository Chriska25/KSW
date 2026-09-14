'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

const BRUSH = 24;
const REVEAL_THRESHOLD = 0.5;

interface ScratchRevealProps {
  photoSrc: string;
  photoAlt: string;
  hintLabel: string;
  initiallyRevealed?: boolean;
  onRevealed?: () => void;
}

export function ScratchReveal({
  photoSrc,
  photoAlt,
  hintLabel,
  initiallyRevealed = false,
  onRevealed,
}: ScratchRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const scratchingRef = useRef(false);
  const revealedRef = useRef(initiallyRevealed);
  const [fadeOut, setFadeOut] = useState(initiallyRevealed);
  const [hidden, setHidden] = useState(initiallyRevealed);

  const drawOverlay = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, '#b8c4d8');
    gradient.addColorStop(0.35, '#9aa8be');
    gradient.addColorStop(0.65, '#c5ceda');
    gradient.addColorStop(1, '#8f9eb5');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = Math.random() * 2 + 0.5;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(51, 67, 107, 0.55)';
    ctx.font = '600 9px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✦', w / 2, h / 2 - 10);
    ctx.font = '500 8px system-ui, sans-serif';
    ctx.fillText(hintLabel, w / 2, h / 2 + 8);
  }, [hintLabel]);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap || revealedRef.current) return;

    const size = wrap.clientWidth;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    drawOverlay(ctx, size, size);
  }, [drawOverlay]);

  const checkReveal = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let transparent = 0;
    const step = 4 * Math.max(1, Math.floor((width * height) / 8000));
    for (let i = 3; i < data.length; i += step) {
      if (data[i] === 0) transparent++;
    }
    const ratio = transparent / (data.length / step);
    if (ratio >= REVEAL_THRESHOLD) {
      revealedRef.current = true;
      setFadeOut(true);
      setTimeout(() => {
        setHidden(true);
        onRevealed?.();
      }, 500);
    }
  }, [onRevealed]);

  const scratch = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas || revealedRef.current) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, BRUSH, 0, Math.PI * 2);
      ctx.fill();
    },
    []
  );

  useEffect(() => {
    initCanvas();
    window.addEventListener('resize', initCanvas);
    return () => window.removeEventListener('resize', initCanvas);
  }, [initCanvas]);

  const onPointerDown = (e: React.PointerEvent) => {
    scratchingRef.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    scratch(e.clientX, e.clientY);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!scratchingRef.current) return;
    scratch(e.clientX, e.clientY);
  };

  const onPointerUp = () => {
    if (!scratchingRef.current) return;
    scratchingRef.current = false;
    checkReveal();
  };

  return (
    <div ref={wrapRef} className="std-scratch-wrap">
      <img src={photoSrc} alt={photoAlt} className="std-scratch-photo" draggable={false} />
      {!hidden && (
        <canvas
          ref={canvasRef}
          className={`std-scratch-canvas${fadeOut ? ' std-fade-out' : ''}`}
          aria-label={hintLabel}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
        />
      )}
    </div>
  );
}
