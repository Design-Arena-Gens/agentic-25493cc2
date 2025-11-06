export type Track = {
  id: string;
  name: string;
  artist: string;
  album: string;
  artwork: string;
  previewUrl: string | null;
  durationMs: number | null;
};

const DEEZER_API = 'https://api.deezer.com';

function mapDeezerTrack(item: any): Track {
  return {
    id: String(item.id),
    name: item.title,
    artist: item.artist?.name ?? 'Unknown Artist',
    album: item.album?.title ?? 'Unknown Album',
    artwork: item.album?.cover_medium || item.album?.cover || item.album?.cover_small || '',
    previewUrl: item.preview || null,
    durationMs: typeof item.duration === 'number' ? item.duration * 1000 : null,
  };
}

export async function fetchTopSongs(country: string = 'global', limit: number = 50): Promise<Track[]> {
  // Deezer global chart ignores country; provide stable free data
  const url = `${DEEZER_API}/chart/0/tracks?limit=${Math.min(limit, 100)}`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) return [];
  const json = await res.json();
  const data = Array.isArray(json.data) ? json.data : [];
  return data.map(mapDeezerTrack);
}

export async function searchTracks(term: string, limit: number = 25): Promise<Track[]> {
  if (!term.trim()) return [];
  const url = `${DEEZER_API}/search?q=${encodeURIComponent(term)}&limit=${Math.min(limit, 50)}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) return [];
  const json = await res.json();
  const data = Array.isArray(json.data) ? json.data : [];
  return data.map(mapDeezerTrack);
}
