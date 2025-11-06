"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <header className="sticky top-0 z-30 bg-neutral-950/70 backdrop-blur border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-4">
        <Link href="/" className="font-bold text-lg">Spotitune</Link>
        <nav className="hidden md:flex items-center gap-4 text-white/70">
          <Link href="/" className={pathname === '/' ? 'text-white' : ''}>Home</Link>
          <Link href="/search" className={pathname?.startsWith('/search') ? 'text-white' : ''}>Search</Link>
        </nav>
        <div className="ml-auto w-72 hidden md:block">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
            <input
              className="w-full bg-white/5 border border-white/10 rounded pl-9 pr-3 py-2 text-sm outline-none focus:ring-2 ring-brand"
              placeholder="Search songs or artists"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const value = (e.target as HTMLInputElement).value;
                  router.push(`/search?q=${encodeURIComponent(value)}`);
                }
              }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
