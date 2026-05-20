"use client";

import { Check } from "lucide-react";
import type { Variant } from "@/lib/components-data";
import { cn } from "@/lib/utils";
import { OpenInFigma } from "@/components/open-in-figma";
import {
  useRegisterVariants,
  useVariants,
} from "@/components/variant-context";
import { AnimatedGradientBorder } from "@/components/css-animations/animated-gradient-border";

export function VariantStage({
  variants,
  fileKey,
  fallbackNodeId,
}: {
  variants: Variant[];
  fileKey: string;
  fallbackNodeId: string;
}) {
  useRegisterVariants(variants);

  const { active, setActive } = useVariants();
  const current = variants.find((v) => v.id === active) ?? variants[0];
  const nodeId = current?.figmaNodeId ?? fallbackNodeId;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_12px_32px_-16px_hsl(0_0%_0%/0.5)]">
      {/* Preview stage */}
      <div className="relative">
        <div className="dotgrid absolute inset-0" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />

        <div className="relative grid h-[400px] place-items-center px-10">
          {current?.cssAnimation === "animated-gradient-border" ? (
            <AnimatedGradientBorder />
          ) : current?.thumbnail ? (
            <PreviewAsset
              src={current.thumbnail}
              alt={current.name}
              intrinsicWidth={current.intrinsicWidth}
              intrinsicHeight={current.intrinsicHeight}
            />
          ) : (
            <PreviewPlaceholder label={current?.name ?? "Preview"} />
          )}
        </div>
      </div>

      {/* Variants — 2-row chip grid (4 per row) */}
      <div className="border-t border-border bg-card/60 px-3 py-3">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {variants.map((v) => {
            const isActive = v.id === active;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setActive(v.id)}
                aria-pressed={isActive}
                className={cn(
                  "group relative overflow-hidden rounded-lg border bg-background/60 text-left transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isActive
                    ? "border-primary ring-1 ring-primary/30"
                    : "border-border hover:border-foreground/30"
                )}
              >
                <div className="relative h-[200px] w-full overflow-hidden border-b border-border bg-background/40">
                  <div className="dotgrid absolute inset-0 opacity-70" />
                  {v.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={v.thumbnail}
                      alt={v.name}
                      className="relative h-full w-full object-contain p-[15px]"
                    />
                  ) : (
                    <div className="relative grid h-full w-full place-items-center">
                      <div className="rounded border border-border bg-background/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                        PNG
                      </div>
                    </div>
                  )}
                  {isActive && (
                    <span className="absolute right-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-full bg-primary text-primary-foreground shadow">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                  )}
                </div>
                <div className="px-2 py-1.5">
                  <span
                    className={cn(
                      "block truncate text-[11px] font-medium",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground group-hover:text-foreground"
                    )}
                  >
                    {v.name}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer — label on the left, CTA on the right */}
      <div className="flex items-center justify-between gap-4 border-t border-border bg-muted/60 px-4 py-3">
        <div className="flex min-w-0 flex-col">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Open in Figma
          </span>
          <span className="truncate text-[13px] font-medium text-foreground">
            {current?.name}
          </span>
        </div>
        <OpenInFigma fileKey={fileKey} nodeId={nodeId} label="Open in Figma" />
      </div>
    </div>
  );
}

const EXPORT_SCALE = 4;
const MAX_W = 500;
const MAX_H = 440;

function PreviewAsset({
  src,
  alt,
  intrinsicWidth,
  intrinsicHeight,
}: {
  src: string;
  alt: string;
  intrinsicWidth?: number;
  intrinsicHeight?: number;
}) {
  const isVideo = src.endsWith(".mp4") || src.endsWith(".webm");

  // Natural display size = intrinsic / 4 (because exports are at 4x).
  // Clamp to the preview surface, preserving aspect ratio.
  let displayW: number | undefined;
  let displayH: number | undefined;
  if (intrinsicWidth && intrinsicHeight) {
    let w = intrinsicWidth / EXPORT_SCALE;
    let h = intrinsicHeight / EXPORT_SCALE;
    const scale = Math.min(1, MAX_W / w, MAX_H / h);
    w *= scale;
    h *= scale;
    displayW = Math.round(w);
    displayH = Math.round(h);
  }

  const style = displayW
    ? { width: displayW, height: displayH }
    : { maxWidth: MAX_W, maxHeight: MAX_H };

  if (isVideo) {
    return (
      <video
        src={src}
        autoPlay
        loop
        muted
        playsInline
        style={style}
        className="block"
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} style={style} className="block h-auto w-auto" />
  );
}

function PreviewPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="relative overflow-hidden rounded-xl border border-border bg-background/90 px-10 py-8 shadow-xl">
        <div className="polka absolute inset-0 opacity-40" />
        <div className="relative">
          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Variant preview
          </div>
          <div className="mt-1.5 text-[18px] font-semibold tracking-tight">
            {label}
          </div>
        </div>
      </div>
      <p className="max-w-[340px] text-[11px] leading-relaxed text-muted-foreground">
        Drop a PNG export at <span className="font-mono">/public</span> and set{" "}
        <span className="font-mono">variant.thumbnail</span> in
        components-data.ts to show the real component here.
      </p>
    </div>
  );
}
