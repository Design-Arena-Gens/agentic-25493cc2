"use client";

import Image from 'next/image';
import { usePlayer } from './PlayerProvider';
import { Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react';

function msToTime(ms: number) {
  const totalSec = Math.floor(ms / 1000);
  const m = Math.floor(totalSec / 60).toString();
  const s = (totalSec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function PlayerBar() {
  const { currentTrack, isPlaying, positionMs, durationMs, togglePlay, playNext, playPrev, seek, volume, setVolume } = usePlayer();

  if (!currentTrack) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 border-t border-white/10 bg-neutral-900/80 backdrop-blur supports-[backdrop-filter]:bg-neutral-900/60">
      <div className="mx-auto max-w-7xl px-4 py-3 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <div className="flex items-center gap-3">
          {currentTrack.artwork ? (
            <Image src={currentTrack.artwork} alt={currentTrack.name} width={48} height={48} className="rounded" />
          ) : (
            <div className="w-12 h-12 bg-neutral-800 rounded" />
          )}
          <div className="overflow-hidden">
            <div className="truncate font-semibold">{currentTrack.name}</div>
            <div className="truncate text-sm text-white/60">{currentTrack.artist}</div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-4">
            <button onClick={playPrev} className="p-2 hover:bg-white/10 rounded">
              <SkipBack size={20} />
            </button>
            <button onClick={togglePlay} className="p-2 bg-white text-black rounded-full w-10 h-10 flex items-center justify-center">
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <button onClick={playNext} className="p-2 hover:bg-white/10 rounded">
              <SkipForward size={20} />
            </button>
          </div>
          <div className="w-full flex items-center gap-3 text-xs text-white/60">
            <span className="tabular-nums">{msToTime(positionMs)}</span>
            <input
              type="range"
              min={0}
              max={durationMs || 1}
              step={500}
              value={Math.min(positionMs, durationMs || 0)}
              onChange={(e) => seek(Number(e.target.value))}
              className="w-full accent-brand"
            />
            <span className="tabular-nums">{msToTime(durationMs)}</span>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-end gap-3">
          <Volume2 size={18} className="text-white/70" />
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-32 accent-brand"
          />
        </div>
      </div>
    </div>
  );
}
