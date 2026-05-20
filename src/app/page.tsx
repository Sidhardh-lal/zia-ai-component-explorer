import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { components } from "@/lib/components-data";
import { categoryTint } from "@/lib/category-tint";

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="polka absolute inset-0 opacity-90" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
        <div className="relative mx-auto max-w-6xl px-8 pb-14 pt-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-2.5 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur">
            <Sparkles className="h-3 w-3 text-primary" />
            <span>Zia AI · Component Explorer</span>
          </div>
          <h1 className="mt-5 max-w-3xl text-[42px] font-semibold leading-[1.05] tracking-[-0.02em]">
            The AI Design System,
            <span className="block text-muted-foreground">
              documented for designers.
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
            Browse variants, read anatomy and guidelines in one place, then
            jump straight to the source in Figma. The web app is the docs
            layer — your library stays the source of truth.
          </p>
          <div className="mt-6 flex items-center gap-2 text-[11px] text-muted-foreground">
            <span className="font-mono">{components.length} components</span>
            <span aria-hidden>·</span>
            <span className="font-mono">
              {components.reduce((n, c) => n + c.variants.length, 0)} variants
            </span>
            <span aria-hidden>·</span>
            <span className="font-mono">dark + light</span>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-6xl px-8 py-10">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              All components
            </h2>
            <p className="mt-1 text-[20px] font-semibold tracking-tight">
              Pick a component to explore
            </p>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            {components.length} total
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {components.map((c) => {
            const t = categoryTint(c.category);
            return (
              <Link key={c.slug} href={`/components/${c.slug}`} className="group">
                <article className="ring-elev relative flex h-full flex-col overflow-hidden rounded-xl bg-card p-5 transition-colors hover:bg-card/80">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-medium ${t.bg} ${t.fg}`}
                    >
                      {c.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </div>

                  <h3 className="mt-4 text-[16px] font-semibold leading-tight tracking-tight">
                    {c.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
                    {c.tagline}
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-border/70 pt-3 font-mono text-[10px] text-muted-foreground">
                    <span>{c.variants.length} variants</span>
                    <span aria-hidden>·</span>
                    <span>{c.useCases.length} use cases</span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
