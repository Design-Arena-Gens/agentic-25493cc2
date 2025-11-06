"use client";

import { useRouter, useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function SearchBar() {
  const router = useRouter();
  const params = useSearchParams();
  const initial = params.get('q') || '';
  const [q, setQ] = useState(initial);

  useEffect(() => {
    setQ(initial);
  }, [initial]);

  return (
    <div className="relative">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
      <input
        className="w-full bg-white/5 border border-white/10 rounded pl-9 pr-3 py-2 text-sm outline-none focus:ring-2 ring-brand"
        placeholder="Search songs or artists"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') router.push(`/search?q=${encodeURIComponent(q)}`);
        }}
      />
    </div>
  );
}
