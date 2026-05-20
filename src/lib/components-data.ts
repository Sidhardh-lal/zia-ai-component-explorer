/**
 * Public data layer for the Component Explorer.
 *
 * This module merges two sources:
 *   - components-generated.ts  → auto-written from Figma (DO NOT EDIT)
 *   - components-overrides.ts  → hand-written docs keyed by slug
 *
 * To refresh the generated side after Figma changes:
 *   npm run sync:figma
 */

import { generatedComponents } from "./components-generated";
import { overrides } from "./components-overrides";
import type {
  ComponentDoc,
  GeneratedComponent,
  ComponentOverride,
} from "./components-types";

const FILE_KEY = "qjidDXpIaWZUk7UWFndNMi";

function merge(
  g: GeneratedComponent,
  o: ComponentOverride | undefined
): ComponentDoc {
  return {
    slug: g.slug,
    name: o?.displayName ?? stripCategoryPrefix(g.name),
    category: g.category,
    tagline: o?.tagline ?? `${g.category} component with ${g.variants.length} variant${g.variants.length === 1 ? "" : "s"}.`,
    description: o?.description ?? "Documentation forthcoming.",
    figma: { fileKey: FILE_KEY, nodeId: g.figmaNodeId },
    variants: g.variants.map((v) => ({
      id: v.id,
      name: v.name,
      figmaNodeId: v.figmaNodeId,
      thumbnail: v.thumbnail,
      intrinsicWidth: v.intrinsicWidth,
      intrinsicHeight: v.intrinsicHeight,
      props: v.props ?? undefined,
      cssAnimation: o?.variants?.[v.id]?.cssAnimation,
    })),
    anatomy: o?.anatomy ?? [],
    useCases: o?.useCases ?? [],
    bestPractices: o?.bestPractices ?? { do: [], dont: [] },
    guidelines: o?.guidelines ?? "",
  };
}

/** "Field / Input Field" → "Input Field"; "Chat Bubble" → "Chat Bubble" */
function stripCategoryPrefix(name: string): string {
  const parts = name.split("/").map((s) => s.trim());
  return parts.length > 1 ? parts.slice(1).join(" / ") : name;
}

export const components: ComponentDoc[] = generatedComponents
  .map((g) => merge(g, overrides[g.slug]))
  .sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));

export function getComponent(slug: string): ComponentDoc | undefined {
  return components.find((c) => c.slug === slug);
}

export function buildFigmaDeepLink(fileKey: string, nodeId: string) {
  return `https://www.figma.com/design/${fileKey}/?node-id=${encodeURIComponent(nodeId)}`;
}

// Re-export shared types so the rest of the app has one import path.
export type { ComponentDoc } from "./components-types";
export type Variant = ComponentDoc["variants"][number];
