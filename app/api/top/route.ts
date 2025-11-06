import { NextResponse } from 'next/server';
import { fetchTopSongs } from '@/lib/itunes';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = Number(searchParams.get('limit') || '50');
    const country = searchParams.get('country') || 'global';
    const tracks = await fetchTopSongs(country, limit);
    return NextResponse.json({ tracks });
  } catch (err) {
    return NextResponse.json({ tracks: [] }, { status: 500 });
  }
}
