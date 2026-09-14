'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const DEFAULT_VOLUME = 0.35;
const PREF_PREFIX = 'ksw-inv-music-pref';

export function musicPreferenceKey(token: string): string {
  return `${PREF_PREFIX}-${token}`;
}

export function readMusicPreference(token: string): boolean | null {
  if (typeof window === 'undefined') return null;
  const v = localStorage.getItem(musicPreferenceKey(token));
  if (v === '1') return true;
  if (v === '0') return false;
  return null;
}

export function writeMusicPreference(token: string, playing: boolean): void {
  localStorage.setItem(musicPreferenceKey(token), playing ? '1' : '0');
}

export function useInvitationMusic(token: string, musicUrl?: string) {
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

    const onPause = () => setPlaying(false);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('pause', onPause);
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
      writeMusicPreference(token, false);
      return true;
    }

    try {
      await audio.play();
      setPlaying(true);
      writeMusicPreference(token, true);
      return true;
    } catch {
      setPlaying(false);
      return false;
    }
  }, [playing, token]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setPlaying(false);
    writeMusicPreference(token, false);
  }, [token]);

  useEffect(() => {
    if (!available) return;
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') pause();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [available, pause]);

  return { playing, toggle, pause, available };
}
