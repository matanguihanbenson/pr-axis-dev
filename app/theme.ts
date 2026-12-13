import { defineTheme } from "@astryxdesign/core/theme";

import { brand } from "../lib/brand";

const { ink, surface, raised, text, muted, accent } = brand;

export const prAxisTheme = defineTheme({
  name: "pr-axis-dark",
  tokens: {
    "--color-background-body": ink,
    "--color-background-surface": surface,
    "--color-background-card": surface,
    "--color-background-muted": raised,
    "--color-background-popover": raised,
    "--color-border": "rgba(255, 255, 255, 0.08)",
    "--color-border-emphasized": "rgba(255, 255, 255, 0.18)",
    "--color-text-primary": text,
    "--color-text-secondary": muted,
    "--color-accent": accent,
    "--color-accent-muted": "rgba(96, 165, 250, 0.12)",
    "--color-text-accent": accent,
    "--color-icon-accent": accent,
    "--color-on-accent": ink,
    "--color-success": "#34d399",
    "--color-error": "#f87171",
    "--radius-container": "12px",
    "--radius-element": "8px",
  },
});

// One mode only: this theme never draws a light page.
export const colorModes = ["dark"] as const;
