import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Wine } from "@/types/wine";
import { asset } from "@/lib/asset-path";
import { countryJa } from "@/lib/home-data";

interface StoryProps {
  wine: Wine;
}

export function Story({ wine }: StoryProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
        <div className="grid lg:grid-cols-2">
          <div className="relative h-64 lg:h-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/home-hero-bottle.png")}
              alt={wine.nameJa}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-wine-night/40 to-transparent lg:bg-gradient-to-r" />
          </div>
          <div className="flex flex-col justify-center p-8 lg:p-12">
            <p className="section-eyebrow">Curation story</p>
            <h2 className="mt-3 font-display text-2xl font-bold leading-relaxed sm:text-3xl">
              「みんなが飲んでる」その先へ。
              <br />
              本当に美味しい一本を。
            </h2>
            <p className="mt-4 text-sm leading-loose text-muted-foreground">
              {countryJa(wine.country)}発、{wine.nameJa}。{wine.whyBuyNow}
            </p>
            <p className="mt-2 line-clamp-3 text-sm leading-loose text-muted-foreground">
              {wine.description}
            </p>
            <Link
              href={`/wines/${wine.id}`}
              className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-85"
            >
              記事を読む <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
