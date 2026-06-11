"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const qs = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
    router.push(`/wines${qs}`);
  }

  return (
    <form onSubmit={handleSubmit} className="relative max-w-xl">
      <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ワイン名・品種・料理・お店で検索"
        className="h-14 w-full rounded-full border border-white/20 bg-white/95 pl-[3.25rem] pr-24 text-sm text-foreground shadow-[var(--shadow-float)] outline-none backdrop-blur placeholder:text-muted-foreground focus:border-gold sm:pr-32"
      />
      <button
        type="submit"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-85"
      >
        探す
      </button>
    </form>
  );
}
