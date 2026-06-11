import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import type { Wine } from "@/types/wine";
import { formatPrice } from "@/lib/utils";
import { storeLabels, storeCategories } from "@/lib/wines";
import { BottleVisual } from "@/components/wine/bottle-visual";

interface WhereToBuyProps {
  wine: Wine;
}

export function WhereToBuy({ wine }: WhereToBuyProps) {
  const sortedStores = [...wine.stores].sort((a, b) => a.price - b.price);
  const lowest = sortedStores[0]?.price;

  return (
    <section className="texture-dark bg-wine-deep py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
        <div className="flex flex-col justify-center">
          <p className="section-eyebrow">Where to buy</p>
          <h2 className="mt-2 font-display text-3xl font-bold">どこで買える？</h2>
          <p className="mt-4 max-w-md text-sm leading-loose text-white/70">
            「飲んでみたいのに、どこに売ってるか分からない」をなくします。
            コンビニ・スーパー・酒屋・ネット、店舗ごとの取扱いと価格を整理。
            最安のお店もひと目で分かります。
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {storeCategories.map((cat) => (
              <Link
                key={cat.category}
                href={`/wines?store=${cat.stores[0].type}`}
                className="rounded-full border border-white/25 px-4 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-gold hover:text-gold"
              >
                {cat.label}で買う
              </Link>
            ))}
          </div>
        </div>

        {/* 取扱店が多いワインの店舗別価格 */}
        <div className="rounded-2xl bg-wine-night/60 p-6 ring-1 ring-white/10">
          <Link href={`/wines/${wine.id}`} className="group flex items-center gap-4">
            <BottleVisual wine={wine} className="h-24 w-16 shrink-0 rounded-lg" />
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-widest text-gold">今週の入手しやすい一本</p>
              <p className="mt-1 truncate font-display text-lg font-bold group-hover:underline">
                {wine.nameJa}
              </p>
              <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-white/55">
                <MapPin className="h-3 w-3" />
                {wine.stores.length}店舗で取扱い中
              </p>
            </div>
          </Link>

          <ul className="mt-5 divide-y divide-white/10">
            {sortedStores.slice(0, 4).map((store) => {
              const cheapest = store.price === lowest;
              return (
                <li key={store.type} className="flex items-center justify-between py-3">
                  <span className="text-sm text-white/85">
                    {storeLabels[store.type] ?? store.name}
                    {cheapest && (
                      <span className="ml-2 rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-wine-night">
                        最安
                      </span>
                    )}
                  </span>
                  <span className="flex items-center gap-3">
                    <span className={`font-display text-base font-bold ${cheapest ? "text-gold" : "text-white/90"}`}>
                      {formatPrice(store.price)}
                    </span>
                    <span className={`text-[10px] ${store.inStock ? "text-emerald-300" : "text-white/40"}`}>
                      {store.inStock ? "在庫あり" : "要確認"}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>

          <Link
            href={`/wines/${wine.id}`}
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold hover:underline"
          >
            このワインの詳細を見る <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
