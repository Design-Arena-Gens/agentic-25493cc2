import { NextResponse } from 'next/server';
import { searchTracks } from '@/lib/itunes';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q') || '';
    const limit = Number(searchParams.get('limit') || '25');
    const tracks = await searchTracks(q, limit);
    return NextResponse.json({ tracks });
  } catch (err) {
    return NextResponse.json({ tracks: [] }, { status: 500 });
  }
}
