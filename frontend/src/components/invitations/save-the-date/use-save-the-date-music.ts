'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const DEFAULT_VOLUME = 0.35;

export function useSaveTheDateMusic(musicUrl?: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const available = Boolean(musicUrl?.trim());

  useEffect(() => {
    if (!musicUrl?.trim()) {
      audioRef.current = null;
      setPlaying(false);
      return;
    }

    const audio = new Audio(musicUrl.trim());
    audio.loop = true;
    audio.volume = DEFAULT_VOLUME;
    audio.preload = 'metadata';
    audioRef.current = audio;

    const onEnded = () => setPlaying(false);
    audio.addEventListener('pause', onEnded);

    return () => {
      audio.removeEventListener('pause', onEnded);
      audio.pause();
      audioRef.current = null;
      setPlaying(false);
    };
  }, [musicUrl]);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return true;
    }

    try {
      await audio.play();
      setPlaying(true);
      return true;
    } catch {
      setPlaying(false);
      return false;
    }
  }, [playing]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setPlaying(false);
  }, []);

  return { playing, toggle, pause, available };
}
