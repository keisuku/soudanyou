import type { Wine, WineType } from "@/types/wine";

export type SortKey = "buzz" | "cospa" | "price-asc" | "price-desc" | "vivino";

export interface WineFilter {
  q?: string;
  type?: WineType;
  country?: string;
  region?: string;
  grape?: string;
  store?: string;
  /** 上限価格（円） */
  budget?: number;
  /** 下限価格（円） */
  minPrice?: number;
}

const normalize = (s: string) => s.toLowerCase().trim();

function matchesQuery(wine: Wine, q: string): boolean {
  const needle = normalize(q);
  if (!needle) return true;
  const haystack = [
    wine.nameJa,
    wine.name,
    wine.producer,
    wine.country,
    wine.region ?? "",
    ...wine.grapeVarieties,
    ...wine.pairings,
    ...wine.tags,
  ]
    .join(" ")
    .toLowerCase();
  return needle.split(/\s+/).every((term) => haystack.includes(term));
}

export function filterWines(wines: Wine[], filter: WineFilter): Wine[] {
  return wines.filter((w) => {
    if (filter.type && w.type !== filter.type) return false;
    if (filter.country && w.country !== filter.country) return false;
    if (filter.region) {
      // データの region は英語表記("Veneto")とフランスのサブ地域は日本語キーが混在
      // するため、region とタグの両方に対して部分一致させる
      const target = normalize(filter.region);
      const regionHit = w.region ? normalize(w.region).includes(target) : false;
      const tagHit = w.tags.some((t) => normalize(t).includes(target));
      if (!regionHit && !tagHit) return false;
    }
    if (filter.grape && !w.grapeVarieties.some((g) => g.includes(filter.grape!))) return false;
    if (filter.store && !w.stores.some((s) => s.type === filter.store)) return false;
    if (filter.budget != null && w.price > filter.budget) return false;
    if (filter.minPrice != null && w.price < filter.minPrice) return false;
    if (filter.q && !matchesQuery(w, filter.q)) return false;
    return true;
  });
}

export function sortWines(wines: Wine[], sort: SortKey): Wine[] {
  const sorted = [...wines];
  switch (sort) {
    case "buzz":
      return sorted.sort((a, b) => b.buzzScore - a.buzzScore);
    case "cospa":
      return sorted.sort((a, b) => b.costPerformance - a.costPerformance);
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "vivino":
      return sorted.sort((a, b) => (b.vivinoScore ?? 0) - (a.vivinoScore ?? 0));
  }
}

/** バズ度・コスパ・Vivino評価の合成スコア。検索結果の中から「有力な1本」を浮かび上がらせる */
export function wineStrength(w: Wine): number {
  const vivino = ((w.vivinoScore ?? 3.5) / 5) * 100;
  return w.buzzScore * 0.45 + w.costPerformance * 0.35 + vivino * 0.2;
}

export function topPicks(wines: Wine[], count = 3): Wine[] {
  return [...wines].sort((a, b) => wineStrength(b) - wineStrength(a)).slice(0, count);
}

/** 出現数順の品種一覧（フィルタチップ用） */
export function allGrapes(wines: Wine[]): { grape: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const w of wines) {
    for (const g of w.grapeVarieties) {
      counts.set(g, (counts.get(g) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([grape, count]) => ({ grape, count }))
    .sort((a, b) => b.count - a.count);
}

/** データに実在する国の一覧（出現数順） */
export function allCountries(wines: Wine[]): { country: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const w of wines) {
    counts.set(w.country, (counts.get(w.country) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([country, count]) => ({ country, count }))
    .sort((a, b) => b.count - a.count);
}
