"use client";

import type { Track } from '@/lib/itunes';
import TrackItem from './TrackItem';

export default function TrackList({ tracks, layout = 'grid' }: { tracks: Track[]; layout?: 'grid' | 'list' }) {
  if (layout === 'list') {
    return (
      <div className="divide-y divide-white/5">
        {tracks.map((t) => (
          <TrackItem key={t.id} track={t} queue={tracks} layout="list" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {tracks.map((t) => (
        <TrackItem key={t.id} track={t} queue={tracks} layout="grid" />
      ))}
    </div>
  );
}
