import { notFound } from "next/navigation";
import { components, getComponent } from "@/lib/components-data";
import { DetailTabPanels } from "@/components/detail-tab-panels";
import { DetailTabsBar } from "@/components/detail-tabs-bar";

export function generateStaticParams() {
  return components.map((c) => ({ slug: c.slug }));
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getComponent(slug);
  if (!c) notFound();

  return (
    <div className="mx-auto max-w-6xl px-8 py-8">
      {/* Title block */}
      <header>
        <h1 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.02em]">
          {c.name}
        </h1>
        <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
          {c.tagline}
        </p>
      </header>

      {/* Tab bar — under the title */}
      <div className="mt-7">
        <DetailTabsBar />
      </div>

      {/* View content — Component (preview + rail) OR Guidelines (stacked) */}
      <div className="mt-10">
        <DetailTabPanels c={c} />
      </div>
    </div>
  );
}
