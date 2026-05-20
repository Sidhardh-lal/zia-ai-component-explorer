/**
 * Deterministic tint mapping for category chips, using Prism palette pairs
 * (700-foreground on 1000-background). Picks based on a string hash so
 * categories that arrive later (e.g. new Figma pages) get a stable color
 * without manual mapping.
 */

const PALETTE = [
  { fg: "text-[#C19BD4]", bg: "bg-[#2E1F35]" }, // Purple
  { fg: "text-[#7AABEF]", bg: "bg-[#14253E]" }, // Blue
  { fg: "text-[#7AE0E0]", bg: "bg-[#133639]" }, // Cyan
  { fg: "text-[#F9B17D]", bg: "bg-[#3E2818]" }, // Orange
  { fg: "text-[#7FCBF0]", bg: "bg-[#142D3C]" }, // Sky-Blue
  { fg: "text-[#79DAB3]", bg: "bg-[#13342A]" }, // Green
  { fg: "text-[#F9D27D]", bg: "bg-[#3E2B18]" }, // Yellow
  { fg: "text-[#EBA6AD]", bg: "bg-[#361917]" }, // Red
];

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function categoryTint(category: string): { fg: string; bg: string } {
  return PALETTE[hash(category) % PALETTE.length];
}
