"use client";

/**
 * Animated gradient border — mirrors the "Video Animation" variant in Figma:
 * a multi-hue conic gradient that slowly rotates around a rounded card, with
 * an opaque inner mask so only the perimeter glows.
 *
 * This is a CSS-only replacement for the MP4 fill embedded in Figma. The
 * Figma source uses a video underlay + white overlay; we mimic the same idea
 * with `background-image` + a layered inner background.
 *
 * The card content is intentionally simple — it stands in for whatever the
 * "Streaming" / "Generating" state of the chat composer looks like.
 */
export function AnimatedGradientBorder({
  width = 360,
  height = 124,
}: {
  width?: number;
  height?: number;
}) {
  return (
    <div
      style={{ width, height }}
      className="relative rounded-2xl p-[1.5px]"
    >
      <style>{`
        @keyframes zia-border-spin {
          to { transform: rotate(1turn); }
        }
        .zia-glow-ring::before {
          content: "";
          position: absolute;
          inset: -25%;
          background: conic-gradient(
            from 0deg,
            #E07A84 0deg,
            #F9B17D 60deg,
            #F9D27D 120deg,
            #79DAB3 180deg,
            #7AABEF 240deg,
            #C19BD4 300deg,
            #E07A84 360deg
          );
          animation: zia-border-spin 6s linear infinite;
          z-index: 0;
        }
        .zia-glow-ring::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: hsl(var(--card));
          z-index: 1;
        }
      `}</style>

      {/* Glow ring */}
      <div className="zia-glow-ring absolute inset-0 overflow-hidden rounded-2xl" />

      {/* Inner card — content sits above the gradient */}
      <div className="relative z-10 flex h-full flex-col justify-between rounded-[14px] bg-card p-4">
        <div className="text-[14px] text-muted-foreground">
          Ask Anything to Zia …
        </div>
        <div className="flex items-center justify-between">
          <div className="flex h-7 w-7 items-center justify-center text-muted-foreground/70">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h10" />
            </svg>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center text-muted-foreground/70">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8" />
              </svg>
            </div>
            <div className="grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-foreground">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
