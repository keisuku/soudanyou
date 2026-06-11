import Link from "next/link";
import { asset } from "@/lib/asset-path";
import { HeroSearch } from "./hero-search";

const quickFilters = [
  { href: "/wines?sort=buzz", label: "🔥 SNSで話題" },
  { href: "/wines?budget=1500", label: "💰 1,500円以下" },
  { href: "/wines?type=red", label: "🍷 赤" },
  { href: "/wines?type=white", label: "🥂 白" },
  { href: "/wines?type=sparkling", label: "🍾 泡" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-wine-night text-white">
      {/* 夜の街の背景写真 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/images/home-hero-street.png")}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-wine-night via-wine-night/55 to-wine-night/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-wine-night/70 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 sm:pt-28 lg:px-8">
        <p className="section-eyebrow">Buzz wine, near you</p>
        <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-wide sm:text-5xl lg:text-6xl">
          話題のワイン、
          <br />
          帰り道に、出会える。
        </h1>
        <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
          Xでバズっている&ldquo;あの一本&rdquo;を、あなたのご近所で。
          価格・買えるお店・味わい・合う料理まで、ぜんぶ整理しました。
        </p>

        <div className="mt-8">
          <HeroSearch />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {quickFilters.map((f) => (
            <Link
              key={f.href}
              href={f.href}
              className="rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
            >
              {f.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
