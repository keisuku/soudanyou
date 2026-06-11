import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { wines } from "@/lib/wines";
import { asset } from "@/lib/asset-path";
import { filterWines, topPicks } from "@/lib/wine-search";
import { pairingCategories } from "@/components/home/pairing";
import { WineCard } from "@/components/wine/wine-card";

export const metadata: Metadata = {
  title: "ペアリングで探す",
  description:
    "焼肉・チーズ・魚介・パスタ。今夜の献立から逆引きで、相性のいいワインを見つけます。",
};

export default function CategoriesPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="section-eyebrow">Pairing</p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">ペアリングで探す</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          今夜の献立から逆引き。それぞれの料理に、いま話題の相性のいい一本を。
        </p>

        <div className="mt-10 space-y-14">
          {pairingCategories.map((cat) => {
            const matched = topPicks(filterWines(wines, { q: cat.q }), 4);
            return (
              <section key={cat.label}>
                <div className="relative h-44 overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(cat.image)}
                    alt={cat.label}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-wine-night/80 via-wine-night/30 to-transparent" />
                  <div className="absolute inset-y-0 left-0 flex flex-col justify-center p-6 sm:p-8">
                    <h2 className="font-display text-3xl font-bold text-white">{cat.label}</h2>
                    <Link
                      href={`/wines?q=${encodeURIComponent(cat.q)}`}
                      className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-gold hover:underline"
                    >
                      すべて見る <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {matched.map((wine) => (
                    <WineCard key={wine.id} wine={wine} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
