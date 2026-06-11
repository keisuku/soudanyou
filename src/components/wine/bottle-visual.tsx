import type { Wine, WineType } from "@/types/wine";
import { cn } from "@/lib/utils";

// ボトル写真が存在しないため、タイプ別に演出した「意図的な」ビジュアルを生成する。
// 欠落画像のプレースホルダーに見えないことが最重要。

const typeTheme: Record<
  WineType,
  { label: string; bg: string; glow: string; glass: string; glassDark: string; labelColor: string }
> = {
  red: {
    label: "赤",
    bg: "linear-gradient(165deg, #2c0a12 0%, #4a0f1f 55%, #23060f 100%)",
    glow: "rgba(196, 60, 90, 0.5)",
    glass: "#5c1020",
    glassDark: "#38000d",
    labelColor: "#f5edda",
  },
  white: {
    label: "白",
    bg: "linear-gradient(165deg, #3a2f12 0%, #6b5a23 55%, #2a2008 100%)",
    glow: "rgba(232, 200, 90, 0.45)",
    glass: "#86702c",
    glassDark: "#4c3e12",
    labelColor: "#fbf6e8",
  },
  rose: {
    label: "ロゼ",
    bg: "linear-gradient(165deg, #3c121f 0%, #74293f 55%, #2a0a14 100%)",
    glow: "rgba(240, 150, 175, 0.45)",
    glass: "#9c4258",
    glassDark: "#5c1f30",
    labelColor: "#fdf0f4",
  },
  sparkling: {
    label: "泡",
    bg: "linear-gradient(165deg, #0e2a23 0%, #1e4f42 55%, #081a14 100%)",
    glow: "rgba(130, 215, 185, 0.4)",
    glass: "#2c6354",
    glassDark: "#143a2f",
    labelColor: "#eefaf4",
  },
};

function BottleSilhouette({ wine, theme }: { wine: Wine; theme: (typeof typeTheme)[WineType] }) {
  const initial = (wine.name.match(/[A-Za-z]/)?.[0] ?? "W").toUpperCase();
  return (
    <svg viewBox="0 0 120 260" className="h-full w-auto drop-shadow-[0_18px_24px_rgba(0,0,0,0.55)]" aria-hidden="true">
      <defs>
        <linearGradient id={`glass-${wine.id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={theme.glassDark} />
          <stop offset="42%" stopColor={theme.glass} />
          <stop offset="58%" stopColor={theme.glass} />
          <stop offset="100%" stopColor={theme.glassDark} />
        </linearGradient>
      </defs>
      {/* キャップ */}
      <rect x="52" y="6" width="16" height="26" rx="3" fill={theme.glassDark} />
      <rect x="52" y="26" width="16" height="4" fill={theme.glow} opacity="0.45" />
      {/* ネック〜ショルダー〜ボディ */}
      <path
        d="M53 30 L53 86 C53 100 36 106 36 124 L36 238 C36 246 42 252 50 252 L70 252 C78 252 84 246 84 238 L84 124 C84 106 67 100 67 86 L67 30 Z"
        fill={`url(#glass-${wine.id})`}
      />
      {/* ハイライト */}
      <path d="M44 116 L44 236 C44 240 45 243 47 245 L47 122 C46 120 45 118 44 116 Z" fill="#ffffff" opacity="0.14" />
      {/* ラベル */}
      <rect x="42" y="148" width="36" height="58" rx="3" fill={theme.labelColor} opacity="0.96" />
      <rect x="42" y="148" width="36" height="58" rx="3" fill="none" stroke={theme.glassDark} strokeOpacity="0.25" />
      <text
        x="60"
        y="180"
        textAnchor="middle"
        fontFamily="Georgia, 'Hiragino Mincho ProN', serif"
        fontSize="24"
        fill={theme.glassDark}
      >
        {initial}
      </text>
      <line x1="49" y1="190" x2="71" y2="190" stroke={theme.glassDark} strokeWidth="0.8" opacity="0.5" />
      <line x1="52" y1="196" x2="68" y2="196" stroke={theme.glassDark} strokeWidth="0.6" opacity="0.35" />
    </svg>
  );
}

interface BottleVisualProps {
  wine: Wine;
  size?: "card" | "hero";
  className?: string;
}

export function BottleVisual({ wine, size = "card", className }: BottleVisualProps) {
  const theme = typeTheme[wine.type];
  return (
    <div
      className={cn(
        "relative flex items-end justify-center overflow-hidden",
        size === "hero" ? "rounded-2xl" : "rounded-t-xl",
        className,
      )}
      style={{ background: theme.bg }}
    >
      {/* ボトル背後のグロー */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(55% 45% at 50% 58%, ${theme.glow} 0%, transparent 70%)`,
        }}
      />
      {/* 棚板のような底面の陰影 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/50 to-transparent" />

      <div className={cn("relative", size === "hero" ? "h-[82%]" : "h-[86%]")}>
        <BottleSilhouette wine={wine} theme={theme} />
      </div>

      {/* タイプバッジ */}
      <span
        className={cn(
          "absolute left-2.5 top-2.5 inline-flex items-center justify-center rounded-full font-bold text-white/95 backdrop-blur-sm",
          size === "hero" ? "h-8 min-w-8 px-2 text-sm" : "h-6 min-w-6 px-1.5 text-[11px]",
        )}
        style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.25)" }}
      >
        {theme.label}
      </span>

      {/* 国コード */}
      <span
        className={cn(
          "absolute bottom-2 right-2.5 font-semibold tracking-[0.2em] text-white/55",
          size === "hero" ? "text-xs" : "text-[10px]",
        )}
      >
        {wine.countryCode}
      </span>
    </div>
  );
}
