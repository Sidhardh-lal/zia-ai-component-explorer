"use client";

import { useState } from "react";
import { ExternalLink, Link2, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { buildFigmaDeepLink } from "@/lib/components-data";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function OpenInFigma({
  fileKey,
  nodeId,
  label = "Open in Figma",
}: {
  fileKey: string;
  nodeId: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  const url = buildFigmaDeepLink(fileKey, nodeId);
  const placeholder = fileKey.startsWith("REPLACE_");

  function handleOpen(e: React.MouseEvent<HTMLAnchorElement>) {
    if (placeholder) {
      e.preventDefault();
      toast.error("Set your Figma file key first", {
        description:
          "Open src/lib/components-data.ts and replace REPLACE_WITH_YOUR_FIGMA_FILE_KEY.",
      });
      return;
    }
    toast.message("Opening in Figma…", {
      description:
        "Once the file loads, drag this component from the Assets panel (⌥2) into your file.",
    });
  }

  async function handleCopyLink() {
    if (placeholder) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied");
      setTimeout(() => setCopied(false), 1400);
    } catch {
      toast.error("Clipboard blocked — copy manually", { description: url });
    }
  }

  return (
    <div className="flex items-center gap-1.5">
      <Button asChild size="sm" className="h-8 gap-1.5 text-[12px]">
        <a href={url} target="_blank" rel="noreferrer" onClick={handleOpen}>
          <ExternalLink className="h-3.5 w-3.5" />
          {label}
        </a>
      </Button>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            onClick={handleCopyLink}
            aria-label="Copy link"
            className="h-8 w-8"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Link2 className="h-3.5 w-3.5" />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Copy link to this variant</TooltipContent>
      </Tooltip>
    </div>
  );
}
