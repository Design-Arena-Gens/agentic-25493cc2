"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { Track } from '@/lib/itunes';

export type PlayerContextValue = {
  currentTrack: Track | null;
  queue: Track[];
  isPlaying: boolean;
  positionMs: number;
  durationMs: number;
  volume: number;
  playTrack: (track: Track, queue?: Track[]) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrev: () => void;
  seek: (ms: number) => void;
  setVolume: (v: number) => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

export const usePlayer = () => {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider');
  return ctx;
};

export const PlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [queue, setQueue] = useState<Track[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [positionMs, setPositionMs] = useState(0);
  const [durationMs, setDurationMs] = useState(0);
  const [volume, setVolumeState] = useState(0.8);

  // Initialize audio element once
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = 'metadata';
      audioRef.current.crossOrigin = 'anonymous';
      audioRef.current.volume = volume;
    }
  }, []);

  // Hook up events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => setPositionMs(audio.currentTime * 1000);
    const onLoaded = () => setDurationMs((audio.duration || 0) * 1000);
    const onEnded = () => {
      // Auto play next
      setIsPlaying(false);
      nextInternal();
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, []);

  const playTrack = useCallback((track: Track, newQueue?: Track[]) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (newQueue) setQueue(newQueue);
    setCurrentTrack(track);
    if (track.previewUrl) {
      audio.src = track.previewUrl;
      audio.play().catch(() => {});
    }
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  }, []);

  const nextInternal = useCallback(() => {
    if (!currentTrack || queue.length === 0) return;
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    const nextIdx = idx >= 0 ? idx + 1 : 0;
    const nextTrack = queue[nextIdx];
    if (nextTrack) playTrack(nextTrack);
  }, [currentTrack, queue, playTrack]);

  const prevInternal = useCallback(() => {
    if (!currentTrack || queue.length === 0) return;
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    const prevIdx = idx > 0 ? idx - 1 : 0;
    const prevTrack = queue[prevIdx];
    if (prevTrack) playTrack(prevTrack);
  }, [currentTrack, queue, playTrack]);

  const seek = useCallback((ms: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(ms / 1000, audio.duration || 0));
  }, []);

  const setVolume = useCallback((v: number) => {
    const audio = audioRef.current;
    setVolumeState(v);
    if (audio) audio.volume = v;
  }, []);

  const value = useMemo<PlayerContextValue>(() => ({
    currentTrack,
    queue,
    isPlaying,
    positionMs,
    durationMs,
    volume,
    playTrack,
    togglePlay,
    playNext: nextInternal,
    playPrev: prevInternal,
    seek,
    setVolume,
  }), [currentTrack, queue, isPlaying, positionMs, durationMs, volume, playTrack, togglePlay, nextInternal, prevInternal, seek, setVolume]);

  return (
    <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
  );
};
