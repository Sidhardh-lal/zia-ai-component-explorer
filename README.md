# Zia AI — Component Explorer (MVP)

A hosted documentation browser for your AI design system. Browse components,
switch variants, read anatomy / use-cases / best-practices, and jump
straight to the source node in Figma.

## The flow

1. Designer opens the explorer in a browser.
2. Picks a component, reads guidelines, switches between variants.
3. Clicks **Open in Figma** — Figma opens the design system file scoped to
   the exact component node.
4. In their own working file, the designer opens the **Assets panel (⌥2)**
   and drags the published component onto their canvas.

**Prerequisite:** the design system must be published as a library and
enabled in the destination Figma file. Once it is, insertion uses Figma's
native library flow — no plugin, no clipboard tricks.

### Why not "paste a link → instance drops in"?

Figma's design canvas does not resolve design-file URLs into instances on
paste. (FigJam and some dialogs do; the design canvas does not.) The
"Open in Figma + Assets panel" flow is the closest you can get without a
companion plugin.

## Setup

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Wire up your real Figma file

1. Open your published design system file in Figma.
2. Grab the **file key** from the URL:
   `figma.com/design/<THIS_IS_THE_FILE_KEY>/Your-File-Name`
3. For each component / variant, right-click the node in Figma → **Copy
   link to selection** — extract the `node-id=...` value.
4. Edit `src/lib/components-data.ts`:
   - Set `FILE_KEY` to your file key.
   - Update each component's `figma.nodeId` and each variant's
     `figmaNodeId` to match.
5. (Optional) Drop PNG exports of each variant into `public/` and set
   `variant.thumbnail` so the preview surface renders the real component.

## What's in the box

- Next.js 15 App Router, Tailwind, shadcn (new-york style), dark theme
- Left nav grouped by category
- Component detail page with variant chips, preview surface, and tabs for
  Overview / Anatomy / Use cases / Best practices / Guidelines
- Open-in-Figma button (deep-links straight to the variant node) plus a
  copy-link button for sharing the URL

## What's intentionally out of scope (MVP)

- Inserting the component directly from the web app. That requires a
  Figma plugin; we explicitly chose the plugin-free path.
- Customization (text, props, color overrides) that survives into Figma.
  Same reason — not possible without a plugin.
- Live Figma REST API fetching of thumbnails. For the MVP, drop PNG
  exports in `public/` and reference them via `variant.thumbnail`.
