"use client";

import Image from 'next/image';
import { Play } from 'lucide-react';
import type { Track } from '@/lib/itunes';
import { usePlayer } from './PlayerProvider';
import cn from 'classnames';

export default function TrackItem({ track, queue, layout = 'grid' }: { track: Track; queue: Track[]; layout?: 'grid' | 'list' }) {
  const { playTrack } = usePlayer();

  const handlePlay = () => playTrack(track, queue);

  if (layout === 'list') {
    return (
      <div className="group grid grid-cols-[56px_1fr_auto] gap-3 items-center p-2 rounded hover:bg-white/5">
        <div className="relative w-14 h-14">
          {track.artwork ? (
            <Image src={track.artwork} alt={track.name} fill className="object-cover rounded" />
          ) : (
            <div className="w-14 h-14 bg-neutral-800 rounded" />
          )}
          <button onClick={handlePlay} className="absolute inset-0 hidden group-hover:flex items-center justify-center bg-black/40">
            <Play size={22} fill="#000" className="bg-white rounded-full p-1 text-black" />
          </button>
        </div>
        <div className="min-w-0">
          <div className="truncate font-medium">{track.name}</div>
          <div className="truncate text-sm text-white/60">{track.artist}</div>
        </div>
        <div className="text-sm text-white/50 hidden md:block">{track.album}</div>
      </div>
    );
  }

  return (
    <div className="group relative rounded-lg overflow-hidden bg-neutral-900 hover:bg-neutral-800 transition">
      <div className="relative aspect-square">
        {track.artwork ? (
          <Image src={track.artwork} alt={track.name} fill className="object-cover" />
        ) : (
          <div className="w-full h-full bg-neutral-800" />
        )}
        <button onClick={handlePlay} className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition p-2 bg-brand text-black rounded-full">
          <Play size={18} />
        </button>
      </div>
      <div className="p-3">
        <div className="truncate font-semibold">{track.name}</div>
        <div className="truncate text-sm text-white/60">{track.artist}</div>
      </div>
    </div>
  );
}
