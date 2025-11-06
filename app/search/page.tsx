import SearchBar from '@/components/SearchBar';
import TrackList from '@/components/TrackList';
import { searchTracks } from '@/lib/itunes';

export const dynamic = 'force-dynamic';

export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q || '').trim();
  const tracks = q ? await searchTracks(q, 25) : [];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold">Search</h1>
      <SearchBar />

      {q && (
        <p className="text-white/60">
          Showing results for <span className="text-white">?{q}?</span>
        </p>
      )}

      {tracks.length > 0 ? (
        <TrackList tracks={tracks} layout="list" />
      ) : (
        <div className="text-white/60">{q ? 'No results found.' : 'Try searching for a song, artist, or album.'}</div>
      )}
    </div>
  );
}
