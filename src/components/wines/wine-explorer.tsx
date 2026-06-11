"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, ChevronDown, X, Medal } from "lucide-react";
import { cn } from "@/lib/utils";
import { wines as allWines, storeCategories, countryCategories, storeLabels } from "@/lib/wines";
import { countryJa } from "@/lib/home-data";
import {
  filterWines,
  sortWines,
  topPicks,
  allGrapes,
  type SortKey,
  type WineFilter,
} from "@/lib/wine-search";
import type { WineType } from "@/types/wine";
import { WineCard } from "@/components/wine/wine-card";

const typeOptions: { type: WineType; label: string }[] = [
  { type: "red", label: "🍷 赤" },
  { type: "white", label: "🥂 白" },
  { type: "sparkling", label: "🍾 泡" },
  { type: "rose", label: "🌸 ロゼ" },
];

const budgetOptions = [
  { label: "〜1,000円", min: undefined, max: 1000 },
  { label: "1,000〜1,500円", min: 1000, max: 1500 },
  { label: "1,500〜2,000円", min: 1500, max: 2000 },
  { label: "2,000円〜", min: 2000, max: undefined },
];

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "buzz", label: "話題度順" },
  { value: "cospa", label: "コスパ順" },
  { value: "price-asc", label: "安い順" },
  { value: "price-desc", label: "高い順" },
  { value: "vivino", label: "評価順" },
];

const GRAPE_CHIP_COUNT = 12;

function Chip({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-muted-foreground hover:border-primary hover:text-primary"
      )}
    >
      {children}
    </button>
  );
}

export function WineExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URLパラメータから初期状態をシード（ヘッダーのドロップダウンリンク対応）
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [type, setType] = useState<WineType | null>(
    () => (searchParams.get("type") as WineType) || null
  );
  const [country, setCountry] = useState<string | null>(() => searchParams.get("country"));
  const [region, setRegion] = useState<string | null>(() => searchParams.get("region"));
  const [grape, setGrape] = useState<string | null>(() => searchParams.get("grape"));
  const [store, setStore] = useState<string | null>(() => searchParams.get("store"));
  const [budgetIdx, setBudgetIdx] = useState<number | null>(() => {
    const budget = searchParams.get("budget");
    if (!budget) return null;
    const max = Number(budget);
    const idx = budgetOptions.findIndex((b) => b.max === max);
    return idx >= 0 ? idx : null;
  });
  const [sort, setSort] = useState<SortKey>(
    () => (searchParams.get("sort") as SortKey) || "buzz"
  );
  const [storeOpen, setStoreOpen] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);
  const [grapesExpanded, setGrapesExpanded] = useState(false);

  // 状態→URL同期（共有可能なリンクを保つ）
  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (type) params.set("type", type);
    if (country) params.set("country", country);
    if (region) params.set("region", region);
    if (grape) params.set("grape", grape);
    if (store) params.set("store", store);
    if (budgetIdx != null && budgetOptions[budgetIdx].max != null) {
      params.set("budget", String(budgetOptions[budgetIdx].max));
    }
    if (budgetIdx != null && budgetOptions[budgetIdx].min != null) {
      params.set("minPrice", String(budgetOptions[budgetIdx].min));
    }
    if (sort !== "buzz") params.set("sort", sort);
    const qs = params.toString();
    router.replace(`/wines${qs ? `?${qs}` : ""}`, { scroll: false });
  }, [query, type, country, region, grape, store, budgetIdx, sort, router]);

  const grapes = useMemo(() => allGrapes(allWines), []);
  const visibleGrapes = grapesExpanded ? grapes : grapes.slice(0, GRAPE_CHIP_COUNT);

  const filter: WineFilter = useMemo(
    () => ({
      q: query || undefined,
      type: type ?? undefined,
      country: country ?? undefined,
      region: region ?? undefined,
      grape: grape ?? undefined,
      store: store ?? undefined,
      budget: budgetIdx != null ? budgetOptions[budgetIdx].max : undefined,
      minPrice: budgetIdx != null ? budgetOptions[budgetIdx].min : undefined,
    }),
    [query, type, country, region, grape, store, budgetIdx]
  );

  const results = useMemo(() => sortWines(filterWines(allWines, filter), sort), [filter, sort]);
  const picks = useMemo(() => (results.length >= 4 ? topPicks(results, 3) : []), [results]);
  const rest = useMemo(
    () => (picks.length > 0 ? results.filter((w) => !picks.some((p) => p.id === w.id)) : results),
    [results, picks]
  );

  const activeChips: { label: string; clear: () => void }[] = [];
  if (query) activeChips.push({ label: `「${query}」`, clear: () => setQuery("") });
  if (type)
    activeChips.push({
      label: typeOptions.find((t) => t.type === type)?.label ?? type,
      clear: () => setType(null),
    });
  if (country)
    activeChips.push({
      label: countryJa(country) + (region ? ` / ${region}` : ""),
      clear: () => {
        setCountry(null);
        setRegion(null);
      },
    });
  if (grape) activeChips.push({ label: grape, clear: () => setGrape(null) });
  if (store)
    activeChips.push({ label: storeLabels[store] ?? store, clear: () => setStore(null) });
  if (budgetIdx != null)
    activeChips.push({ label: budgetOptions[budgetIdx].label, clear: () => setBudgetIdx(null) });

  function resetAll() {
    setQuery("");
    setType(null);
    setCountry(null);
    setRegion(null);
    setGrape(null);
    setStore(null);
    setBudgetIdx(null);
    setSort("buzz");
  }

  return (
    <div>
      {/* ── フィルタパネル ── */}
      <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] sm:p-6">
        {/* Search */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ワイン名・品種・料理・タグで検索"
            className="h-12 w-full rounded-full border border-border bg-background pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
          />
        </div>

        {/* Type */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 w-12 text-xs font-bold text-muted-foreground">タイプ</span>
          {typeOptions.map((t) => (
            <Chip
              key={t.type}
              active={type === t.type}
              onClick={() => setType(type === t.type ? null : t.type)}
            >
              {t.label}
            </Chip>
          ))}
        </div>

        {/* Budget */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 w-12 text-xs font-bold text-muted-foreground">予算</span>
          {budgetOptions.map((b, i) => (
            <Chip
              key={b.label}
              active={budgetIdx === i}
              onClick={() => setBudgetIdx(budgetIdx === i ? null : i)}
            >
              {b.label}
            </Chip>
          ))}
        </div>

        {/* Grape */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 w-12 shrink-0 text-xs font-bold text-muted-foreground">品種</span>
          {visibleGrapes.map(({ grape: g, count }) => (
            <Chip key={g} active={grape === g} onClick={() => setGrape(grape === g ? null : g)}>
              {g} <span className="opacity-60">{count}</span>
            </Chip>
          ))}
          {grapes.length > GRAPE_CHIP_COUNT && (
            <button
              type="button"
              onClick={() => setGrapesExpanded(!grapesExpanded)}
              className="text-xs font-medium text-primary hover:underline"
            >
              {grapesExpanded ? "閉じる" : `他${grapes.length - GRAPE_CHIP_COUNT}品種`}
            </button>
          )}
        </div>

        {/* Store accordion */}
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setStoreOpen(!storeOpen)}
            className="inline-flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-foreground"
          >
            お店で絞る
            {store && (
              <span className="ml-1 rounded-full bg-primary px-2 py-0.5 text-[10px] text-primary-foreground">
                {storeLabels[store] ?? store}
              </span>
            )}
            <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", storeOpen && "rotate-180")} />
          </button>
          {storeOpen && (
            <div className="mt-2 grid gap-3 rounded-xl border border-border bg-background p-4 sm:grid-cols-2 lg:grid-cols-4">
              {storeCategories.map((cat) => (
                <div key={cat.category}>
                  <h4 className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                    {cat.label}
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {cat.stores.map((s) => (
                      <Chip
                        key={s.type}
                        active={store === s.type}
                        onClick={() => setStore(store === s.type ? null : s.type)}
                      >
                        {s.label}
                      </Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Country accordion */}
        <div className="mt-2">
          <button
            type="button"
            onClick={() => setCountryOpen(!countryOpen)}
            className="inline-flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-foreground"
          >
            国・産地で絞る
            {country && (
              <span className="ml-1 rounded-full bg-primary px-2 py-0.5 text-[10px] text-primary-foreground">
                {countryJa(country)}
                {region ? ` / ${region}` : ""}
              </span>
            )}
            <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", countryOpen && "rotate-180")} />
          </button>
          {countryOpen && (
            <div className="mt-2 space-y-3 rounded-xl border border-border bg-background p-4">
              {countryCategories.map((cat) => (
                <div key={cat.country} className="flex flex-wrap items-center gap-1">
                  {cat.subRegions ? (
                    <>
                      <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                        {cat.label}
                      </span>
                      <Chip
                        active={country === cat.country && !region}
                        onClick={() => {
                          if (country === cat.country && !region) {
                            setCountry(null);
                          } else {
                            setCountry(cat.country);
                            setRegion(null);
                          }
                        }}
                      >
                        すべて
                      </Chip>
                      {cat.subRegions.map((r) => (
                        <Chip
                          key={r.key}
                          active={country === cat.country && region === r.key}
                          onClick={() => {
                            if (country === cat.country && region === r.key) {
                              setCountry(null);
                              setRegion(null);
                            } else {
                              setCountry(cat.country);
                              setRegion(r.key);
                            }
                          }}
                        >
                          {r.label}
                        </Chip>
                      ))}
                    </>
                  ) : (
                    <Chip
                      active={country === cat.country}
                      onClick={() => {
                        setCountry(country === cat.country ? null : cat.country);
                        setRegion(null);
                      }}
                    >
                      {cat.label}
                    </Chip>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── 結果ヘッダー ── */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm">
            <strong className="font-display text-2xl text-primary">{results.length}</strong>
            <span className="ml-1 text-muted-foreground">本ヒット</span>
          </p>
          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              {chip.label}
              <X className="h-3 w-3" />
            </button>
          ))}
          {activeChips.length > 1 && (
            <button
              type="button"
              onClick={resetAll}
              className="text-xs text-muted-foreground underline hover:text-foreground"
            >
              すべて解除
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {sortOptions.map((opt) => (
            <Chip key={opt.value} active={sort === opt.value} onClick={() => setSort(opt.value)}>
              {opt.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* ── この条件のベスト3 ── */}
      {picks.length > 0 && (
        <section className="mt-8">
          <div className="flex items-center gap-2">
            <Medal className="h-5 w-5 text-gold" />
            <h2 className="font-display text-xl font-bold">この条件のベスト3</h2>
            <span className="text-xs text-muted-foreground">話題度×コスパ×評価で選出</span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {picks.map((wine, i) => (
              <WineCard
                key={wine.id}
                wine={wine}
                rank={i + 1}
                className={i === 0 ? "ring-2 ring-gold" : ""}
              />
            ))}
          </div>
        </section>
      )}

      {/* ── 結果グリッド ── */}
      {rest.length > 0 && (
        <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", picks.length > 0 ? "mt-10" : "mt-8")}>
          {rest.map((wine) => (
            <WineCard key={wine.id} wine={wine} />
          ))}
        </div>
      )}

      {/* ── 空状態 ── */}
      {results.length === 0 && (
        <div className="mt-12 rounded-2xl border border-dashed border-border bg-card py-16 text-center">
          <p className="font-display text-xl font-bold">条件に合うワインが見つかりませんでした</p>
          <p className="mt-2 text-sm text-muted-foreground">
            条件をゆるめるか、フィルタをリセットしてお試しください。
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-5 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-85"
          >
            フィルタをリセット
          </button>
        </div>
      )}
    </div>
  );
}
