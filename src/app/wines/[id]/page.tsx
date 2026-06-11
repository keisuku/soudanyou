import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Star,
  Flame,
  Gauge,
  Thermometer,
  Percent,
  MapPin,
  ExternalLink,
  CircleCheck,
  CircleSlash,
} from "lucide-react";
import { wines, getWineById, storeLabels, storeCategories } from "@/lib/wines";
import { countryJa, rakutenSearchUrl } from "@/lib/home-data";
import { sortTweetUrls } from "@/lib/tweets";
import { wineStrength } from "@/lib/wine-search";
import { pairingImage } from "@/lib/pairing-images";
import { formatPrice, cn } from "@/lib/utils";
import type { Wine } from "@/types/wine";
import { BottleVisual } from "@/components/wine/bottle-visual";
import { WineCard } from "@/components/wine/wine-card";
import { LazyTweetEmbed } from "@/components/wine/lazy-tweet-embed";
import { FavoriteButton } from "@/components/wine/favorite-button";
import { CompareButton } from "@/components/wine/compare-button";
import { ShareButton } from "@/components/wine/share-button";

export function generateStaticParams() {
  return wines.map((w) => ({ id: w.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const wine = wines.find((w) => w.id === id);
  if (!wine) return {};
  return {
    title: `${wine.nameJa}（${formatPrice(wine.price)}）`,
    description: `${wine.whyBuyNow} — どこで買える・価格・味わい・合う料理まで。${wine.description.slice(0, 80)}`,
  };
}

const typeLabels: Record<Wine["type"], string> = {
  red: "赤ワイン",
  white: "白ワイン",
  rose: "ロゼ",
  sparkling: "スパークリング",
};

function storeCategoryLabel(storeType: string): string | null {
  for (const cat of storeCategories) {
    if (cat.stores.some((s) => s.type === storeType)) return cat.label;
  }
  return null;
}

function relatedWines(wine: Wine): Wine[] {
  return wines
    .filter((w) => w.id !== wine.id)
    .map((w) => {
      let score = 0;
      if (w.grapeVarieties.some((g) => wine.grapeVarieties.includes(g))) score += 3;
      if (w.country === wine.country) score += 2;
      if (w.type === wine.type) score += 1;
      if (Math.abs(w.price - wine.price) <= 500) score += 1;
      return { wine: w, score };
    })
    .filter((e) => e.score > 0)
    .sort((a, b) => b.score - a.score || wineStrength(b.wine) - wineStrength(a.wine))
    .slice(0, 4)
    .map((e) => e.wine);
}

function VivinoStars({ score }: { score: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" title={`Vivino ${score.toFixed(1)}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(
            "h-3.5 w-3.5",
            i <= Math.round(score) ? "fill-gold text-gold" : "text-white/30"
          )}
        />
      ))}
      <span className="ml-1 text-sm font-bold text-gold">{score.toFixed(1)}</span>
    </span>
  );
}

export default async function WineDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const wine = await getWineById(id);
  if (!wine) notFound();

  const sortedStores = [...wine.stores].sort((a, b) => a.price - b.price);
  const lowestPrice = sortedStores[0]?.price;
  const tweetUrls = sortTweetUrls(wine.tweetUrls);
  const related = relatedWines(wine);

  return (
    <div className="bg-background">
      {/* ── ヒーローバンド ── */}
      <section className="texture-dark bg-wine-deep text-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-xs text-white/50">
            <Link href="/" className="hover:text-white">トップ</Link>
            <span>/</span>
            <Link href="/wines" className="hover:text-white">ワインを探す</Link>
            <span>/</span>
            <span className="text-white/80">{wine.nameJa}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
            <BottleVisual wine={wine} size="hero" className="h-80 lg:h-[420px]" />

            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white/90">
                  {typeLabels[wine.type]}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-white/60">
                  <MapPin className="h-3 w-3" />
                  {countryJa(wine.country)}
                  {wine.region ? ` / ${wine.region}` : ""}
                </span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">
                {wine.nameJa}
              </h1>
              <p className="mt-1 text-sm tracking-wide text-white/55">
                {wine.name} — {wine.producer}
              </p>

              <blockquote className="mt-5 border-l-2 border-gold pl-4 font-display text-lg leading-relaxed text-gold">
                {wine.whyBuyNow}
              </blockquote>

              {/* Stat chips */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                <span className="rounded-lg bg-white/10 px-4 py-2 font-display text-2xl font-bold">
                  {formatPrice(wine.price)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm">
                  <Flame className="h-4 w-4" />
                  バズ度 <strong>{wine.buzzScore}</strong>
                </span>
                {wine.vivinoScore != null && (
                  <span className="inline-flex items-center rounded-lg bg-white/10 px-3 py-2">
                    <VivinoStars score={wine.vivinoScore} />
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm">
                  <Gauge className="h-4 w-4" />
                  コスパ <strong>{wine.costPerformance}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm">
                  <Percent className="h-4 w-4" />
                  {wine.abv}%
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm">
                  <Thermometer className="h-4 w-4" />
                  {wine.servingTemp}
                </span>
              </div>

              {/* Grapes */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-white/50">品種:</span>
                {wine.grapeVarieties.map((g) => (
                  <Link
                    key={g}
                    href={`/wines?grape=${encodeURIComponent(g)}`}
                    className="rounded-full border border-white/25 px-3 py-1 text-xs text-white/80 transition-colors hover:border-gold hover:text-gold"
                  >
                    {g}
                  </Link>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <FavoriteButton wineId={wine.id} />
                <CompareButton wineId={wine.id} />
                <ShareButton title={wine.nameJa} text={wine.whyBuyNow} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {/* ── どこで買える？ ── */}
        <section>
          <p className="section-eyebrow">Where to buy</p>
          <h2 className="mt-2 font-display text-2xl font-bold">どこで買える？</h2>
          <div className="mt-5 overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-4 py-3 font-bold">お店</th>
                  <th className="hidden px-4 py-3 font-bold sm:table-cell">カテゴリ</th>
                  <th className="px-4 py-3 text-right font-bold">価格</th>
                  <th className="px-4 py-3 text-right font-bold">在庫</th>
                </tr>
              </thead>
              <tbody>
                {sortedStores.map((store) => {
                  const cheapest = store.price === lowestPrice;
                  return (
                    <tr
                      key={store.type}
                      className={cn(
                        "border-b border-border last:border-0",
                        cheapest && "bg-gold/10"
                      )}
                    >
                      <td className="px-4 py-3 font-medium">
                        {storeLabels[store.type] ?? store.name}
                        {cheapest && (
                          <span className="ml-2 rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-wine-night">
                            最安
                          </span>
                        )}
                      </td>
                      <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                        {storeCategoryLabel(store.type) ?? "—"}
                      </td>
                      <td className={cn("px-4 py-3 text-right font-display font-bold", cheapest && "text-primary")}>
                        {formatPrice(store.price)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {store.inStock ? (
                          <span className="inline-flex items-center gap-1 text-xs text-emerald-700">
                            <CircleCheck className="h-3.5 w-3.5" /> あり
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                            <CircleSlash className="h-3.5 w-3.5" /> 要確認
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {wine.buyLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-85"
              >
                {link.store}で見る（{formatPrice(link.price)}）
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
            {wine.buyLinks.length === 0 && (
              <a
                href={rakutenSearchUrl(wine.nameJa)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-85"
              >
                楽天市場で探す
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">
            ※ 価格は参考値です。最新の価格・在庫は各店舗でご確認ください。
          </p>
        </section>

        {/* ── テイスティング ── */}
        <section>
          <p className="section-eyebrow">Tasting note</p>
          <h2 className="mt-2 font-display text-2xl font-bold">どう美味しい？</h2>
          <div className="mt-5 rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
            <p className="leading-loose text-foreground/90">{wine.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {wine.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/wines?q=${encodeURIComponent(tag)}`}
                  className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── ペアリング ── */}
        <section>
          <p className="section-eyebrow">Pairing</p>
          <h2 className="mt-2 font-display text-2xl font-bold">合わせたい料理</h2>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {wine.pairings.map((pairing) => {
              const image = pairingImage(pairing);
              return (
                <Link
                  key={pairing}
                  href={`/wines?q=${encodeURIComponent(pairing)}`}
                  className="group relative h-32 overflow-hidden rounded-xl border border-border shadow-[var(--shadow-card)]"
                >
                  {image ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image}
                        alt={pairing}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-wine-night/85 via-wine-night/20 to-transparent" />
                    </>
                  ) : (
                    <div className="texture-dark h-full w-full bg-wine-mid" />
                  )}
                  <span className="absolute bottom-3 left-3 font-display text-lg font-bold text-white">
                    {pairing}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ── Xでの評判 ── */}
        {tweetUrls.length > 0 && (
          <section>
            <p className="section-eyebrow">Buzz on X</p>
            <h2 className="mt-2 font-display text-2xl font-bold">Xでの評判</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              実際にバズっている投稿が、このワインのエビデンスです。
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {tweetUrls.map((url) => (
                <div
                  key={url}
                  className="overflow-hidden rounded-xl border border-border bg-card p-3 shadow-[var(--shadow-card)]"
                >
                  <LazyTweetEmbed tweetUrl={url} className="min-h-[200px]" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── 関連ワイン ── */}
        {related.length > 0 && (
          <section>
            <p className="section-eyebrow">You may also like</p>
            <h2 className="mt-2 font-display text-2xl font-bold">これも話題です</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((w) => (
                <WineCard key={w.id} wine={w} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
