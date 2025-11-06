import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';
import PlayerBar from '@/components/PlayerBar';
import { PlayerProvider } from '@/components/PlayerProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Spotitune',
  description: 'A Spotify-like music player powered by free iTunes/Apple feeds',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white`}>        
        <PlayerProvider>
          <div className="min-h-screen pb-24">
            <Navbar />
            <main className="px-4 md:px-8 py-4">{children}</main>
          </div>
          <PlayerBar />
        </PlayerProvider>
      </body>
    </html>
  );
}
