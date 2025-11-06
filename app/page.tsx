import Image from 'next/image';
import { fetchTopSongs } from '@/lib/itunes';
import TrackList from '@/components/TrackList';

export const revalidate = 3600; // Revalidate top charts hourly

export default async function Home() {
  const tracks = await fetchTopSongs('us', 50);

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl md:text-3xl font-bold">Top Songs Today</h1>
        <p className="text-white/60">Powered by Apple Music public charts</p>
      </section>

      <TrackList tracks={tracks} layout="grid" />

      <section className="mt-10 rounded-lg bg-gradient-to-r from-[#1DB954]/20 to-[#1DB954]/10 p-6 flex items-center gap-4">
        <Image src="/logo.svg" alt="logo" width={40} height={40} />
        <div>
          <h2 className="font-semibold">Search for your favorites</h2>
          <p className="text-white/60">Use the search page to find songs and play previews.</p>
        </div>
      </section>
    </div>
  );
}
