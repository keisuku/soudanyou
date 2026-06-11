"use client";

import Link from "next/link";
import type { Wine } from "@/types/wine";
import { cn, formatPrice } from "@/lib/utils";
import { storeLabels } from "@/lib/wines";
import { Star, UtensilsCrossed, Flame } from "lucide-react";
import { FavoriteButton } from "@/components/wine/favorite-button";
import { BottleVisual } from "@/components/wine/bottle-visual";

interface WineCardProps {
  wine: Wine;
  rank?: number;
  className?: string;
}

export function WineCard({ wine, rank, className }: WineCardProps) {
  return (
    <Link href={`/wines/${wine.id}`} className="relative block h-full">
      <div className="absolute right-3 top-3 z-10">
        <FavoriteButton wineId={wine.id} size="sm" />
      </div>
      {rank != null && (
        <span className="absolute left-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-gold font-display text-sm font-bold text-wine-night shadow">
          {rank}
        </span>
      )}
      <article
        className={cn(
          "group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-float)]",
          className
        )}
      >
        <BottleVisual wine={wine} className="h-40" />

        <div className="flex flex-1 flex-col p-4">
          {/* Origin + price */}
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[11px] tracking-wide text-muted-foreground">
              {wine.country}
              {wine.region ? ` / ${wine.region}` : ""}
            </span>
            <span className="shrink-0 font-display text-lg font-bold text-primary">
              {formatPrice(wine.price)}
            </span>
          </div>

          {/* Name */}
          <h3 className="mt-1 font-display text-base font-bold leading-snug text-foreground">
            {wine.nameJa}
          </h3>

          {/* Why buy now */}
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {wine.whyBuyNow}
          </p>

          {/* Scores */}
          <div className="mt-3 flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1 font-semibold text-primary">
              <Flame className="h-3.5 w-3.5" />
              バズ度 {wine.buzzScore}
            </span>
            {wine.vivinoScore && (
              <span className="flex items-center gap-0.5 font-semibold text-gold">
                <Star className="h-3.5 w-3.5 fill-gold" />
                {wine.vivinoScore.toFixed(1)}
              </span>
            )}
          </div>

          {/* Pairings */}
          <div className="mt-2 flex items-center gap-1 text-[10px] text-muted-foreground">
            <UtensilsCrossed className="h-3 w-3 shrink-0" />
            {wine.pairings.slice(0, 3).map((p) => (
              <span key={p} className="rounded bg-secondary px-1.5 py-0.5">
                {p}
              </span>
            ))}
          </div>

          {/* Stores */}
          <div className="mt-auto pt-3">
            <div className="flex flex-wrap gap-1">
              {wine.stores.slice(0, 3).map((s) => (
                <span
                  key={s.type}
                  className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground"
                >
                  {storeLabels[s.type] ?? s.name}
                </span>
              ))}
              {wine.stores.length > 3 && (
                <span className="px-1 text-[10px] text-muted-foreground">
                  +{wine.stores.length - 3}
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
