"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

export const DETAIL_TABS = [
  { value: "component", label: "Component" },
  { value: "guidelines", label: "Guidelines" },
] as const;

export type DetailTabValue = (typeof DETAIL_TABS)[number]["value"];

type Ctx = {
  active: DetailTabValue;
  setActive: (v: DetailTabValue) => void;
};

const TabsCtx = React.createContext<Ctx | null>(null);

export function DetailTabsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [active, setActive] = React.useState<DetailTabValue>("component");

  // Reset to Component view whenever the slug changes.
  React.useEffect(() => {
    setActive("component");
  }, [pathname]);

  return (
    <TabsCtx.Provider value={{ active, setActive }}>{children}</TabsCtx.Provider>
  );
}

export function useDetailTabs() {
  const ctx = React.useContext(TabsCtx);
  if (!ctx) throw new Error("useDetailTabs must be used inside DetailTabsProvider");
  return ctx;
}

export function useIsDetailRoute() {
  const pathname = usePathname();
  return pathname?.startsWith("/components/") ?? false;
}
