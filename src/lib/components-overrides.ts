import type { ComponentOverride } from "./components-types";

/**
 * Hand-written documentation for components, keyed by slug.
 *
 * Generated metadata (name, category, variants, thumbnails, node-ids) comes
 * from Figma via `npm run sync:figma`. Anything documentation-flavored that
 * Figma can't carry — anatomy, use cases, do/don't, guidelines — lives here.
 *
 * Slugs match the auto-generated slugs in components-generated.ts. To find a
 * slug, look at the URL on the component page (e.g. /components/<slug>).
 */
export const overrides: Record<string, ComponentOverride> = {
  "chat-bubble": {
    displayName: "Chat Bubble",
    tagline: "Conversational message container for AI assistant turns.",
    description:
      "The primary container for assistant output. Supports plain text, expanded states, attachments (PDF / image / photo), and animated reveals. Pair with Prompt Suggestions and the AI prompt field.",
    anatomy: [
      {
        label: "Container",
        description:
          "Rounded surface with subtle border; expands vertically with content.",
      },
      {
        label: "Content body",
        description:
          "Markdown-capable text region. Truncates with top/bottom crops at extreme lengths.",
      },
      {
        label: "Action rail",
        description:
          "Microphone + send affordances on the right edge; stay anchored as content scrolls.",
      },
    ],
    useCases: [
      "Assistant replies in a multi-turn conversation.",
      "Inline AI commentary within a record view.",
      "Embedded preview of an AI-generated draft.",
    ],
    bestPractices: {
      do: [
        "Use the Minimised state as the resting form on tight surfaces.",
        "Show the attachment chip inline with the prompt, not in a separate bar.",
      ],
      dont: [
        "Don't show two bubbles back-to-back without a separator turn.",
        "Don't truncate without exposing an expand affordance.",
      ],
    },
    guidelines:
      "Width caps around 440px even on wide screens — the Chat Bubble is meant to read like a chat message, not a document. Use Content Bottom Crop / Top Crop only when there's a clear scroll affordance below or above.",
    variants: {
      "state-video-animation": { cssAnimation: "animated-gradient-border" },
    },
  },

  "voice-recording-bar": {
    displayName: "Voice Recording Bar",
    tagline: "Live recording surface for voice-to-prompt capture.",
    description:
      "Replaces the prompt input while the user is dictating. Shows live waveform, elapsed time, and confirm/cancel affordances. Falls back to Info and Error states when the mic or backend has issues.",
    anatomy: [
      {
        label: "Waveform",
        description:
          "Live audio visualization; flatlines when paused, pulses in Default.",
      },
      { label: "Timer", description: "Elapsed recording time in mm:ss." },
      {
        label: "Actions",
        description: "Cancel (X) on the left, confirm (✓) on the right.",
      },
    ],
    useCases: [
      "Voice prompt entry in the AI composer.",
      "Quick voice note capture from a record detail page.",
    ],
    bestPractices: {
      do: [
        "Show the Error state if mic permission is denied — never silently fail.",
        "Keep the cancel affordance always visible, even mid-recording.",
      ],
      dont: [
        "Don't auto-submit when the user pauses speaking.",
        "Don't replace the timer with a generic spinner — users need time feedback.",
      ],
    },
    guidelines:
      "The bar replaces the prompt input in place; layout above and below must stay stable to avoid jarring shifts when entering/exiting voice mode.",
  },

  "field-input-field": {
    displayName: "Input Field",
    tagline: "Single-line text field with the Zia AI mark slot.",
    description:
      "Standard input field with an inline slot for the AI mark indicator. Use everywhere a record or property is editable with optional AI assistance.",
    bestPractices: {
      do: ["Reserve the AI mark slot even if the AI affordance is off — avoids reflow when it turns on."],
      dont: ["Don't stack two fields with active AI marks side-by-side without spacing."],
    },
  },

  "input-input-ai-mark": {
    displayName: "AI Mark",
    tagline: "Small inline indicator that an input is AI-enabled.",
    description:
      "Compact 16-24px mark that lives inside or beside an input. Comes in Simple (single-color) and Coloured (gradient) treatments.",
  },

  "agent-agent-avatar": {
    displayName: "Agent Avatar",
    tagline: "44px avatar for an AI agent identity.",
    description:
      "Visual identity for an AI agent in chat, lists, and headers. Pair with the agent's display name.",
  },

  "tag-zia-tag": {
    displayName: "Zia Tag",
    tagline: "Pill tag denoting AI-generated or AI-assisted content.",
    description:
      "Use as an unobtrusive marker beside content the AI has produced or modified.",
  },

  "prompt-suggestions": {
    displayName: "Prompt Suggestions",
    tagline: "Tap-to-prompt suggestion chips.",
    description:
      "Low-commitment way to surface starter prompts and follow-ups. Pair with the AI prompt field.",
  },

  "chat-side-bar-side-panel": {
    displayName: "Chat Side Panel",
    tagline: "Standing side panel for an Ask Zia conversation.",
    description:
      "Vertical panel that anchors to the right edge of the app and hosts a persistent Ask Zia conversation, history, and quick actions.",
  },

  "ai-button-primary": {
    displayName: "AI Button — Primary",
    tagline: "Solid primary button for AI-initiated actions.",
    description:
      "Use for the primary call-to-action when the user is invoking AI on a surface — generate, summarize, draft, etc. The leading sparkle icon signals AI-driven intent.",
    bestPractices: {
      do: [
        "Use at most one primary AI button per surface.",
        "Pair with a clear, verb-led label: 'Generate', 'Draft', 'Summarize'.",
      ],
      dont: [
        "Don't use it for non-AI actions just because it looks distinct.",
        "Don't disable without showing why (tooltip or inline hint).",
      ],
    },
    guidelines:
      "Pick Large for hero actions, Medium for inline composer surfaces, Small for dense list rows.",
  },

  "ai-button-gradeint": {
    displayName: "AI Button — Gradient",
    tagline: "Gradient-bordered button that signals an active AI affordance.",
    description:
      "Same role as the Primary button, but the multi-hue gradient border emphasizes AI agency. Use sparingly — when overused, it stops feeling special.",
    bestPractices: {
      do: ["Reserve for marquee AI moments (first-time use, hero actions)."],
      dont: ["Don't mix on the same surface as the Primary AI button — pick one."],
    },
  },

  "ai-short-button-primary": {
    displayName: "AI Short Button — Primary",
    tagline: "Compact primary button for tight composer toolbars.",
    description:
      "Same role as AI Button Primary but tuned for narrow rails and inline placement. Four size steps from Small to Large.",
    bestPractices: {
      do: ["Choose Small / Small-Medium when the button shares a row with input fields."],
      dont: ["Don't drop below Small — the touch target stops being reliable."],
    },
  },

  "ai-short-button-gradient": {
    displayName: "AI Short Button — Gradient",
    tagline: "Compact gradient button for inline AI invocations.",
    description:
      "Gradient companion to AI Short Button Primary. Use in chat composers, search affordances, and AI quick-action chips.",
  },
};
