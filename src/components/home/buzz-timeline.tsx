import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Wine } from "@/types/wine";
import { pickPrimaryTweetUrl } from "@/lib/tweets";
import { LazyTweetEmbed } from "@/components/wine/lazy-tweet-embed";

interface BuzzTimelineProps {
  wines: Wine[];
}

export function BuzzTimeline({ wines }: BuzzTimelineProps) {
  const entries = wines
    .map((wine) => ({ wine, tweetUrl: pickPrimaryTweetUrl(wine.tweetUrls) }))
    .filter((e): e is { wine: Wine; tweetUrl: string } => Boolean(e.tweetUrl))
    .slice(0, 6);

  if (entries.length === 0) return null;

  return (
    <section className="border-y border-border bg-secondary/40 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="section-eyebrow">Buzz timeline</p>
            <h2 className="mt-2 font-display text-3xl font-bold">バズタイムライン</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Xでみんなが今日飲んでいる一本。投稿がそのままエビデンスです。
            </p>
          </div>
          <Link
            href="/posts"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            もっと見る <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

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
                className="flex items-center justify-between border-t border-border bg-secondary/50 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                <span className="truncate font-display">{wine.nameJa}</span>
                <span className="ml-2 inline-flex shrink-0 items-center gap-1 text-primary">
                  このワインを見る <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
