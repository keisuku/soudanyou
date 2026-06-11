import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Wine } from "@/types/wine";
import { WineCard } from "@/components/wine/wine-card";

interface FeaturedGridProps {
  wines: Wine[];
}

export function FeaturedGrid({ wines }: FeaturedGridProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between">
        <div>
          <p className="section-eyebrow">Featured</p>
          <h2 className="mt-2 font-display text-3xl font-bold">注目のワイン</h2>
        </div>
        <Link
          href="/wines"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          すべて見る <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {wines.map((wine) => (
          <WineCard key={wine.id} wine={wine} />
        ))}
      </div>
    </section>
  );
}
