import { z } from "zod";

// Presets live in code, not in the database. Adding a preset = add a name here + its CSS/tokens.
export const Preset = z.enum([
  "light-minimal",
  "dark-minimal",
  "light-soft",
  "dark-soft",
  "light-paper",
  "dark-ink",
  "light-frost",
  "dark-void",
  "light-glass",
  "dark-glass",
  "forest",
  "coffee",
  "ocean",
]);

// Tokens = simple settings from the builder (color picker, font select, radius slider).
// All optional: anything not set comes from the chosen preset.
export const Tokens = z
  .object({
    primaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use #rrggbb"),
    fontFamily: z.enum(["Inter", "Roboto", "Georgia", "system"]),
    borderRadius: z.number().int().min(0).max(32),
  })
  .partial();

export const ThemeSchema = z.object({
  presetId: Preset,
  tokens: Tokens.default({}),
  // Empty string = no custom CSS. The server also sanitizes this (no @import, no external url()).
  customCss: z.string().max(10000).default(""),
  // Bump on every save, so older versions can be restored.
  version: z.number().int().min(1),
});

export type Theme = z.infer<typeof ThemeSchema>;
export type PresetId = z.infer<typeof Preset>;
