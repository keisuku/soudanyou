import { wines } from "@/lib/wines";
import { wineStrength } from "@/lib/wine-search";
import { Hero } from "@/components/home/hero";
import { BuzzRanking } from "@/components/home/buzz-ranking";
import { Story } from "@/components/home/story";
import { WhereToBuy } from "@/components/home/where-to-buy";
import { Pairing } from "@/components/home/pairing";
import { BuzzTimeline } from "@/components/home/buzz-timeline";
import { Voices } from "@/components/home/voices";
import { FeaturedGrid } from "@/components/home/featured-grid";

// 静的書き出しのためビルド時にデータを確定させる
const byBuzz = [...wines].sort((a, b) => b.buzzScore - a.buzzScore);
const topBuzz = byBuzz.slice(0, 5);

// キュレーション：話題上位のうちツイートと説明が充実している1本
const storyWine =
  byBuzz.find((w) => w.tweetUrls.length >= 3 && w.description.length > 80) ?? byBuzz[0];

// 入手しやすさの見本：取扱店舗が最も多い1本
const multiStoreWine = [...wines].sort((a, b) => b.stores.length - a.stores.length)[0];

// タイムライン：ランキングと被らない話題ワイン
const timelineWines = byBuzz.filter((w) => !topBuzz.some((t) => t.id === w.id));

// みんなの声：Vivino高評価から
const voiceWines = [...wines]
  .filter((w) => w.vivinoScore != null)
  .sort((a, b) => (b.vivinoScore ?? 0) - (a.vivinoScore ?? 0));

// 注目：合成スコア上位（ランキング掲載分は除く）
const featured = [...wines]
  .sort((a, b) => wineStrength(b) - wineStrength(a))
  .filter((w) => !topBuzz.some((t) => t.id === w.id))
  .slice(0, 8);

export default function Page() {
  return (
    <div className="bg-background">
      <Hero />
      <BuzzRanking wines={topBuzz} />
      <Story wine={storyWine} />
      <WhereToBuy wine={multiStoreWine} />
      <Pairing wines={wines} />
      <BuzzTimeline wines={timelineWines} />
      <Voices wines={voiceWines} />
      <FeaturedGrid wines={featured} />
    </div>
  );
}
