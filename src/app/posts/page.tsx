import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { wines } from "@/lib/wines";
import { pickPrimaryTweetUrl } from "@/lib/tweets";
import { formatPrice } from "@/lib/utils";
import { LazyTweetEmbed } from "@/components/wine/lazy-tweet-embed";

export const metadata: Metadata = {
  title: "バズタイムライン",
  description:
    "Xで実際にバズっているワイン投稿のタイムライン。気になった投稿から、そのままワインの詳細・買えるお店へ。",
};

const entries = [...wines]
  .sort((a, b) => b.buzzScore - a.buzzScore)
  .map((wine) => ({ wine, tweetUrl: pickPrimaryTweetUrl(wine.tweetUrls) }))
  .filter((e): e is { wine: (typeof wines)[number]; tweetUrl: string } => Boolean(e.tweetUrl))
  .slice(0, 30);

export default function PostsPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="section-eyebrow">Buzz timeline</p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">バズタイムライン</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Xでみんなが今日飲んでいる一本。投稿がそのままエビデンスです。気になったら詳細ページへ。
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {entries.map(({ wine, tweetUrl }) => (
            <article
              key={wine.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
            >
              <div className="flex-1 p-3">
                <LazyTweetEmbed
                  tweetUrl={tweetUrl}
                  className="min-h-[200px]"
                  contentClassName="[&_.twitter-tweet]:!my-0"
                />
              </div>
              <Link
                href={`/wines/${wine.id}`}
                className="flex items-center justify-between border-t border-border bg-secondary/50 px-4 py-3 text-sm transition-colors hover:bg-secondary"
              >
                <span className="min-w-0">
                  <span className="block truncate font-display font-bold">{wine.nameJa}</span>
                  <span className="text-xs text-muted-foreground">{formatPrice(wine.price)}</span>
                </span>
                <span className="ml-2 inline-flex shrink-0 items-center gap-1 font-medium text-primary">
                  詳細を見る <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
