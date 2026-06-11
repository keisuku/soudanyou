import Link from "next/link";
import { Star, Quote } from "lucide-react";
import type { Wine } from "@/types/wine";

function firstSentence(text: string): string {
  const idx = text.indexOf("。");
  return idx > 0 ? text.slice(0, idx + 1) : text;
}

interface VoicesProps {
  wines: Wine[];
}

export function Voices({ wines }: VoicesProps) {
  const entries = wines.filter((w) => w.vivinoScore != null).slice(0, 3);
  if (entries.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="section-eyebrow">Voices</p>
      <h2 className="mt-2 font-display text-3xl font-bold">みんなの声</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        SNSの反響と編集部のテイスティングメモから。
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {entries.map((wine) => (
          <figure
            key={wine.id}
            className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
          >
            <Quote className="h-6 w-6 text-gold/60" />
            <blockquote className="mt-3 flex-1 font-display text-base leading-loose text-foreground/90">
              {firstSentence(wine.description)}
            </blockquote>
            <figcaption className="mt-4 border-t border-border pt-4">
              <span className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i <= Math.round(wine.vivinoScore ?? 0)
                        ? "fill-gold text-gold"
                        : "text-border"
                    }`}
                  />
                ))}
                <span className="ml-1 text-xs font-bold text-gold">
                  {wine.vivinoScore?.toFixed(1)}
                </span>
              </span>
              <Link
                href={`/wines/${wine.id}`}
                className="mt-2 block truncate text-sm font-medium text-primary hover:underline"
              >
                {wine.nameJa}
              </Link>
              <p className="mt-0.5 text-[11px] text-muted-foreground">Xで話題・編集部要約</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
