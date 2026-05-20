"use client";

import * as React from "react";
import type { Variant } from "@/lib/components-data";

type Ctx = {
  variants: Variant[];
  active: string;
  setActive: (id: string) => void;
};

const VariantCtx = React.createContext<Ctx | null>(null);

export function VariantProvider({ children }: { children: React.ReactNode }) {
  const [variants, setVariants] = React.useState<Variant[]>([]);
  const [active, setActive] = React.useState("");

  return (
    <InternalCtx.Provider value={{ variants, setVariants, active, setActive }}>
      <VariantCtx.Provider value={{ variants, active, setActive }}>
        {children}
      </VariantCtx.Provider>
    </InternalCtx.Provider>
  );
}

/**
 * Called by the detail page to publish the current component's variants
 * to the right sidebar.
 */
export function useRegisterVariants(variants: Variant[]) {
  const ctx = React.useContext(InternalCtx);
  if (!ctx) throw new Error("useRegisterVariants needs VariantProvider");
  const { setVariants, setActive } = ctx;

  React.useEffect(() => {
    setVariants(variants);
    setActive(variants[0]?.id ?? "");
    return () => {
      setVariants([]);
      setActive("");
    };
  }, [variants, setVariants, setActive]);
}

export function useVariants() {
  const ctx = React.useContext(VariantCtx);
  if (!ctx) throw new Error("useVariants must be used inside VariantProvider");
  return ctx;
}

type Internal = Ctx & {
  setVariants: (v: Variant[]) => void;
};
const InternalCtx = React.createContext<Internal | null>(null);
