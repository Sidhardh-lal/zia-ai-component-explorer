/**
 * Shared types for the component-explorer data layer.
 *
 * The data flows in two streams that merge at runtime:
 *
 *   generated  (from Figma via npm run sync:figma)
 *      |
 *      |  + overrides (your hand-written docs)
 *      v
 *   ComponentDoc (consumed by the app)
 */

export type GeneratedVariant = {
  id: string;
  /** Human-friendly name shown in the UI, e.g. "Coloured". */
  name: string;
  /** The Figma variant name verbatim, e.g. "State=Coloured". */
  rawName: string;
  /** node-id of this specific variant inside the component-set. */
  figmaNodeId: string;
  /** Path under /public, e.g. "/components/input-input-ai-mark/state-simple.png". */
  thumbnail: string;
  /** Bitmap dimensions at 4x export — divide by 4 for the natural display size. */
  intrinsicWidth: number;
  intrinsicHeight: number;
  props: Record<string, string> | null;
};

export type GeneratedComponent = {
  slug: string;
  name: string;
  category: string;
  pageName: string;
  figmaNodeId: string;
  type: "COMPONENT" | "COMPONENT_SET";
  variants: GeneratedVariant[];
};

/**
 * Variant-level override. Currently used to swap the static PNG preview for
 * a CSS-driven animation when Figma encoded the variant as a video fill.
 */
export type VariantOverride = {
  /** Key matched against the CSS animation registry in css-animations/. */
  cssAnimation?: "animated-gradient-border";
};

/** Hand-written documentation keyed by component slug. */
export type ComponentOverride = {
  /** Optional UI rename (defaults to generated.name with slashes stripped). */
  displayName?: string;
  /** Short one-line description. */
  tagline?: string;
  /** Long-form description shown on the Overview section. */
  description?: string;
  anatomy?: { label: string; description: string }[];
  useCases?: string[];
  bestPractices?: { do: string[]; dont: string[] };
  guidelines?: string;
  /** Per-variant overrides keyed by the generated variant id. */
  variants?: Record<string, VariantOverride>;
};

/** Final shape the app consumes. Merge of generated + override. */
export type ComponentDoc = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  figma: { fileKey: string; nodeId: string };
  variants: {
    id: string;
    name: string;
    figmaNodeId: string;
    thumbnail?: string;
    intrinsicWidth?: number;
    intrinsicHeight?: number;
    props?: Record<string, string>;
    cssAnimation?: VariantOverride["cssAnimation"];
  }[];
  anatomy: { label: string; description: string }[];
  useCases: string[];
  bestPractices: { do: string[]; dont: string[] };
  guidelines: string;
};
