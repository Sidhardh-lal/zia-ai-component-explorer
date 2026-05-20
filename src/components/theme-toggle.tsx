"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const isDark = mounted ? resolvedTheme === "dark" : true;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-border bg-card/70 p-0.5 transition-colors hover:bg-card",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      )}
    >
      {/* Track icons (dimmed, sit behind the thumb) */}
      <span className="pointer-events-none absolute inset-0 flex items-center justify-between px-1.5 text-muted-foreground/60">
        <Moon className="h-3 w-3" />
        <Sun className="h-3 w-3" />
      </span>

      {/* Thumb */}
      <span
        className={cn(
          "relative z-10 grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground shadow transition-transform duration-200 ease-out",
          isDark ? "translate-x-0" : "translate-x-5"
        )}
      >
        {isDark ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
      </span>
    </button>
  );
}
