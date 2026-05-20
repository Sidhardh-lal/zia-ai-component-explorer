"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useIsDetailRoute } from "@/components/detail-tabs-context";

export function TopBarBreadcrumb() {
  const isDetail = useIsDetailRoute();
  if (!isDetail) return null;

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-1 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
    >
      <ChevronLeft className="h-3.5 w-3.5" />
      All components
    </Link>
  );
}
