# Figma sync pipeline

The Component Explorer keeps its catalog in sync with the Figma source of
truth via this pipeline. Plug-and-play: add a component to a 🔴 page in
the source file, run the sync, and it appears in the explorer with
thumbnails and node-ids wired.

## Files

- `last-export.txt` — raw output of the Figma extraction script (JSON
  envelope from `figma_execute`, including base64 PNGs and metadata).
- `save-exports.py` — parses `last-export.txt`, decodes base64 PNGs into
  `public/components/<slug>/<variant>.png`, and emits `manifest.json`.
- `manifest.json` — flat list of components keyed by slug, with variants,
  thumbnails, categories, and Figma node-ids.
- `generate-ts.mjs` — converts `manifest.json` into
  `src/lib/components-generated.ts`, the TypeScript module the app reads.

## Run

```bash
npm run sync:figma
```

This decodes the latest `last-export.txt`, writes all PNGs, and
regenerates `components-generated.ts`.

## Refreshing the export

To pull the latest from Figma, run this script via the MCP bridge (Figma
Desktop must be open with the Desktop Bridge plugin running on the source
file). The script enumerates every page whose name starts with 🔴, then
exports every `COMPONENT` and `COMPONENT_SET` it finds.

```js
// figma_execute payload
await figma.loadAllPagesAsync();
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const categoryFromPage = (n) =>
  n.replace(/^🔴\s*/u, "").replace(/^Zia AI\s*[-—]?\s*/i, "").replace(/\s*-\s*Final$/i, "").trim() || "Other";

const exports = [];
for (const page of figma.root.children) {
  if (!page.name.startsWith("🔴")) continue;
  for (const node of page.children) {
    if (node.type !== "COMPONENT" && node.type !== "COMPONENT_SET") continue;
    const componentSlug = slugify(node.name);
    const category = categoryFromPage(page.name);
    const variants = [];
    if (node.type === "COMPONENT") {
      const bytes = await node.exportAsync({ format: "PNG", constraint: { type: "SCALE", value: 2 } });
      variants.push({ name: "Default", slug: "default", figmaNodeId: node.id, props: null, b64: figma.base64Encode(bytes) });
    } else {
      for (const child of node.children) {
        if (child.type !== "COMPONENT") continue;
        const bytes = await child.exportAsync({ format: "PNG", constraint: { type: "SCALE", value: 2 } });
        variants.push({ name: child.name, slug: slugify(child.name), figmaNodeId: child.id, props: child.variantProperties || null, b64: figma.base64Encode(bytes) });
      }
    }
    exports.push({ pageName: page.name, category, componentName: node.name, componentSlug, figmaNodeId: node.id, type: node.type, variants });
  }
}
return exports;
```

Save the resulting JSON envelope as `scripts/last-export.txt`, then run
`npm run sync:figma`.

## How documentation prose stays attached

Generated data (visuals, structure, node-ids) gets blown away on every
sync. Hand-written documentation prose lives in
`src/lib/components-overrides.ts`, keyed by slug. New slugs that don't
have an override entry get sensible defaults; existing overrides stay
intact across syncs.
