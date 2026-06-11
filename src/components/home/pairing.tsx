import Link from "next/link";
import type { Wine } from "@/types/wine";
import { asset } from "@/lib/asset-path";
import { formatPrice } from "@/lib/utils";
import { filterWines, topPicks } from "@/lib/wine-search";

export const pairingCategories = [
  { label: "焼肉・お肉", q: "肉", image: "/images/home-food-yakiniku.png" },
  { label: "チーズ", q: "チーズ", image: "/images/home-food-cheese.png" },
  { label: "魚介", q: "魚介", image: "/images/home-food-seafood.png" },
  { label: "パスタ・ピザ", q: "パスタ", image: "/images/home-food-pasta.png" },
];

interface PairingProps {
  wines: Wine[];
}

export function Pairing({ wines }: PairingProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="section-eyebrow">Pairing</p>
      <h2 className="mt-2 font-display text-3xl font-bold">おすすめペアリング</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        今夜の献立から逆引き。料理に合う一本がすぐ見つかります。
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {pairingCategories.map((cat) => {
          const matched = topPicks(filterWines(wines, { q: cat.q }), 1)[0];
          return (
            <Link
              key={cat.label}
              href={`/wines?q=${encodeURIComponent(cat.q)}`}
              className="group relative h-56 overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-float)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(cat.image)}
                alt={cat.label}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-night/90 via-wine-night/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-display text-xl font-bold text-white">{cat.label}</p>
                {matched && (
                  <p className="mt-1 truncate text-xs text-white/75">
                    {matched.nameJa}（{formatPrice(matched.price)}）ほか
                  </p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
