"use client";

import { Check, X } from "lucide-react";
import { useDetailTabs } from "@/components/detail-tabs-context";
import { VariantStage } from "@/components/variant-stage";
import type { ComponentDoc } from "@/lib/components-data";

export function DetailTabPanels({ c }: { c: ComponentDoc }) {
  const { active } = useDetailTabs();

  if (active === "component") {
    return (
      <VariantStage
        variants={c.variants}
        fileKey={c.figma.fileKey}
        fallbackNodeId={c.figma.nodeId}
      />
    );
  }

  // Guidelines — all sections stacked, scroll to browse.
  return (
    <div className="flex flex-col gap-14">
      <Section label="Overview">
        <p className="max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
          {c.description}
        </p>
      </Section>

      <Section label="Anatomy">
        <ol className="max-w-2xl space-y-2">
          {c.anatomy.map((part, i) => (
            <li
              key={part.label}
              className="flex gap-3 rounded-lg border border-border bg-card/50 p-3.5"
            >
              <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-border bg-background font-mono text-[10px] font-medium">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div>
                <div className="text-[13px] font-semibold tracking-tight">
                  {part.label}
                </div>
                <div className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                  {part.description}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Where to use it">
        <ul className="max-w-2xl space-y-2">
          {c.useCases.map((u) => (
            <li
              key={u}
              className="rounded-lg border border-border bg-card/50 p-3.5 text-[13px] leading-relaxed text-muted-foreground"
            >
              {u}
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Best practices">
        <div className="grid max-w-4xl grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-[hsl(var(--success)/0.3)] bg-[hsl(var(--success-tint))] p-4">
            <div className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[hsl(var(--success))]">
              <Check className="h-3.5 w-3.5" />
              Do
            </div>
            <ul className="space-y-2 text-[13px] leading-relaxed text-muted-foreground">
              {c.bestPractices.do.map((d) => (
                <li key={d} className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[hsl(var(--success))]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[hsl(var(--danger)/0.3)] bg-[hsl(var(--danger-tint))] p-4">
            <div className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[hsl(var(--danger))]">
              <X className="h-3.5 w-3.5" />
              Don&rsquo;t
            </div>
            <ul className="space-y-2 text-[13px] leading-relaxed text-muted-foreground">
              {c.bestPractices.dont.map((d) => (
                <li key={d} className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[hsl(var(--danger))]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section label="Guidelines">
        <p className="max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
          {c.guidelines}
        </p>
      </Section>
    </div>
  );
}

function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </h2>
      {children}
    </section>
  );
}
