"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { components } from "@/lib/components-data";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-card/40">
      {/* Brand */}
      <div className="flex h-14 items-center border-b border-border px-5">
        <div className="flex flex-col leading-tight">
          <span className="text-[13px] font-semibold tracking-tight">Zia AI</span>
          <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
            Component Explorer
          </span>
        </div>
      </div>

      <ScrollArea className="flex-1 pt-3">
        <nav className="px-3 pb-6">
          <ul className="space-y-0.5">
            {components.map((c) => {
              const href = `/components/${c.slug}`;
              const active = pathname === href;
              return (
                <li key={c.slug}>
                  <Link
                    href={href}
                    className={cn(
                      "block rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors",
                      active
                        ? "bg-primary text-primary-foreground"
                        : "font-normal text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                    )}
                  >
                    {c.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </ScrollArea>

      <div className="border-t border-border p-4 text-[11px] leading-relaxed text-muted-foreground">
        <p>
          <span className="font-medium text-foreground">Tip.</span> Click{" "}
          <span className="font-medium text-foreground">Open in Figma</span> to
          jump to the source node, then drag from the Assets panel into your file.
        </p>
      </div>
    </aside>
  );
}
