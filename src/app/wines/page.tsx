import type { Metadata } from "next";
import { Suspense } from "react";
import { WineExplorer } from "@/components/wines/wine-explorer";

export const metadata: Metadata = {
  title: "ワインを探す",
  description:
    "Xで話題のワインを、タイプ・予算・品種・お店・国から検索。価格と買えるお店までまとめて分かります。",
};

export default function WinesPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="section-eyebrow">Find your wine</p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">ワインを探す</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          タイプ・予算・品種・お店・国から絞り込み。検索結果の中の&ldquo;有力な一本&rdquo;もすぐ分かります。
        </p>

        <div className="mt-8">
          {/* useSearchParams を使うため Suspense 境界が必須（静的書き出し） */}
          <Suspense
            fallback={
              <div className="rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
                読み込み中...
              </div>
            }
          >
            <WineExplorer />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
