import { Search } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { TopBarBreadcrumb } from "@/components/topbar-breadcrumb";

export function TopBar() {
  return (
    <header className="grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-4 border-b border-border bg-background/80 px-6 backdrop-blur">
      {/* Left — breadcrumb (detail routes only) */}
      <div className="flex items-center">
        <TopBarBreadcrumb />
      </div>

      {/* Center — search */}
      <div className="flex justify-center">
        <button
          type="button"
          className="flex h-9 w-[320px] max-w-full items-center gap-2 rounded-full border border-border bg-card/60 px-4 text-[13px] text-muted-foreground transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Search className="h-3.5 w-3.5" />
          <span>Search components…</span>
          <kbd className="ml-auto rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] font-medium">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right — theme toggle */}
      <div className="flex items-center justify-end">
        <ThemeToggle />
      </div>
    </header>
  );
}
