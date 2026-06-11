import Link from "next/link";
import { Wine } from "lucide-react";

const exploreLinks = [
  { href: "/wines?type=red", label: "赤ワイン" },
  { href: "/wines?type=white", label: "白ワイン" },
  { href: "/wines?type=sparkling", label: "スパークリング" },
  { href: "/wines?type=rose", label: "ロゼ" },
  { href: "/wines?sort=buzz", label: "話題のワイン" },
];

const storeLinks = [
  { href: "/wines?store=seven", label: "セブンで買える" },
  { href: "/wines?store=aeon", label: "イオンで買える" },
  { href: "/wines?store=kaldi", label: "カルディで買える" },
  { href: "/wines?store=yamaya", label: "ヤマヤで買える" },
  { href: "/wines?store=rakuten", label: "楽天で買える" },
];

const siteLinks = [
  { href: "/posts", label: "バズタイムライン" },
  { href: "/categories", label: "ペアリングで探す" },
  { href: "/quiz", label: "今夜の1本診断" },
  { href: "/compare", label: "ワイン比較" },
  { href: "/favorites", label: "お気に入り" },
];

export function Footer() {
  return (
    <footer className="texture-dark bg-wine-night text-white">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-14 text-center sm:px-6 lg:px-8">
          <Wine className="h-8 w-8 text-gold" />
          <p className="font-display text-2xl font-bold tracking-wide sm:text-3xl">
            今夜の一本を、見つけよう。
          </p>
          <p className="max-w-xl text-sm leading-relaxed text-white/60">
            Xで話題のワインを、価格・買えるお店・合う料理まで整理。
            帰り道のコンビニやスーパーで、そのまま手に取れます。
          </p>
          <Link
            href="/wines"
            className="rounded-full bg-gold px-8 py-3 text-sm font-bold text-wine-night transition-opacity hover:opacity-85"
          >
            ワインを探す
          </Link>
        </div>
      </div>

      {/* Link columns */}
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-display text-lg font-bold text-cream">ご近所バズワイン</p>
          <p className="mt-2 text-xs leading-relaxed text-white/55">
            コンビニ・スーパーで買える手頃なワインを
            <br />
            コスパと話題度で厳選して紹介するサイトです。
          </p>
        </div>
        {[
          { title: "探す", links: exploreLinks },
          { title: "お店で買う", links: storeLinks },
          { title: "サイト", links: siteLinks },
        ].map((col) => (
          <div key={col.title}>
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              {col.title}
            </h3>
            <ul className="mt-3 space-y-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-[10px] text-white/45 sm:px-6 lg:px-8">
          <p>
            &copy; {new Date().getFullYear()} ご近所バズワイン.
            価格は参考値です。最新の価格は各店舗でご確認ください。
          </p>
          <p className="mt-1">Vivinoスコアは各ワインのVivino公式ページの値を参照しています。</p>
        </div>
      </div>
    </footer>
  );
}
