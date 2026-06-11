import { asset } from "./asset-path";

// 撮り下ろし写真があるのは 肉・チーズ・魚介・パスタ の4ジャンルのみ。
// pairings のテキスト表記ゆれをキーワードでジャンルに寄せる。
const groups: { image: string; keywords: string[] }[] = [
  {
    image: "/images/home-food-yakiniku.png",
    keywords: ["肉", "ステーキ", "BBQ", "ハンバーグ", "ハンバーガー", "ジビエ", "ラム"],
  },
  {
    image: "/images/home-food-cheese.png",
    keywords: ["チーズ", "生ハム", "前菜", "タパス"],
  },
  {
    image: "/images/home-food-seafood.png",
    keywords: ["魚", "シーフード", "牡蠣", "寿司", "刺身", "カルパッチョ", "天ぷら", "パエリア"],
  },
  {
    image: "/images/home-food-pasta.png",
    keywords: ["パスタ", "ピザ", "リゾット", "イタリア"],
  },
];

/** ペアリング名に対応する料理写真。該当ジャンルがなければ null */
export function pairingImage(pairing: string): string | null {
  for (const group of groups) {
    if (group.keywords.some((k) => pairing.includes(k))) return asset(group.image);
  }
  return null;
}
