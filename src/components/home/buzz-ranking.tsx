import Link from "next/link";
import { Flame, Star, ArrowRight } from "lucide-react";
import type { Wine } from "@/types/wine";
import { formatPrice } from "@/lib/utils";
import { storeLabels } from "@/lib/wines";
import { pickPrimaryTweetUrl } from "@/lib/tweets";
import { BottleVisual } from "@/components/wine/bottle-visual";
import { LazyTweetEmbed } from "@/components/wine/lazy-tweet-embed";

interface BuzzRankingProps {
  wines: Wine[];
}

export function BuzzRanking({ wines }: BuzzRankingProps) {
  const [first, ...rest] = wines;
  if (!first) return null;
  const firstTweet = pickPrimaryTweetUrl(first.tweetUrls);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between">
        <div>
          <p className="section-eyebrow">Trending on X</p>
          <h2 className="mt-2 font-display text-3xl font-bold">SNSで話題</h2>
        </div>
        <Link
          href="/wines?sort=buzz"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          もっと見る <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* 1位：大きく + 実ツイート */}
        <Link
          href={`/wines/${first.id}`}
          className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] transition-all hover:shadow-[var(--shadow-float)]"
        >
          <span className="absolute left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gold font-display text-lg font-bold text-wine-night shadow">
            1
          </span>
          <BottleVisual wine={first} size="hero" className="h-64 rounded-none" />
          <div className="flex flex-1 flex-col p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1 text-sm font-bold text-primary">
                <Flame className="h-4 w-4" /> バズ度 {first.buzzScore}
              </span>
              <span className="font-display text-2xl font-bold text-primary">
                {formatPrice(first.price)}
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold leading-snug">
              {first.nameJa}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {first.whyBuyNow}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {first.stores.slice(0, 4).map((s) => (
                <span
                  key={s.type}
                  className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted-foreground"
                >
                  {storeLabels[s.type] ?? s.name}
                </span>
              ))}
            </div>
          </div>
        </Link>

        <div className="space-y-4">
          {firstTweet && (
            <div className="overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-[var(--shadow-card)]">
              <p className="px-2 pb-1 pt-1 text-[11px] font-bold uppercase tracking-widest text-gold">
                実際にバズっている投稿
              </p>
              <LazyTweetEmbed tweetUrl={firstTweet} className="min-h-[180px]" />
            </div>
          )}

          {/* 2位以下：コンパクトな行 */}
          <ol className="space-y-3">
            {rest.map((wine, i) => (
              <li key={wine.id}>
                <Link
                  href={`/wines/${wine.id}`}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-card p-3 shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-float)]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-sm font-bold text-secondary-foreground">
                    {i + 2}
                  </span>
                  <BottleVisual wine={wine} className="h-16 w-12 shrink-0 rounded-lg" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-bold">{wine.nameJa}</p>
                    <p className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-0.5 font-semibold text-primary">
                        <Flame className="h-3 w-3" /> {wine.buzzScore}
                      </span>
                      {wine.vivinoScore && (
                        <span className="inline-flex items-center gap-0.5 font-semibold text-gold">
                          <Star className="h-3 w-3 fill-gold" /> {wine.vivinoScore.toFixed(1)}
                        </span>
                      )}
                      <span className="truncate">
                        {wine.stores
                          .slice(0, 2)
                          .map((s) => storeLabels[s.type] ?? s.name)
                          .join("・")}
                      </span>
                    </p>
                  </div>
                  <span className="shrink-0 font-display text-base font-bold text-primary">
                    {formatPrice(wine.price)}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
