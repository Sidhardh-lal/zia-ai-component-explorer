"use client";

import { cn } from "@/lib/utils";
import {
  DETAIL_TABS,
  useDetailTabs,
  useIsDetailRoute,
} from "@/components/detail-tabs-context";

export function DetailTabsBar() {
  const isDetail = useIsDetailRoute();
  const { active, setActive } = useDetailTabs();

  if (!isDetail) return null;

  return (
    <div
      role="tablist"
      aria-orientation="horizontal"
      className="inline-flex items-center gap-1 rounded-lg border border-border bg-card/60 p-1"
    >
      {DETAIL_TABS.map((t) => {
        const isActive = t.value === active;
        return (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => setActive(t.value)}
            className={cn(
              "min-w-[120px] rounded-md px-4 py-1.5 text-[13px] font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              isActive
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
