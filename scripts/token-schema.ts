import { z } from "zod";
import { categories } from "./token-categories.ts";

export const metadataSchema = z.strictObject({
  category: z.enum(Object.keys(categories)),
  data_visualization_contrast_pairing: z.array(z.string()).nullish(),
  description: z.string().nullish(),
  source: z.string(),
  sourceExpression: z.string(),
  sourceName: z.string(),
  text_contrast_pairing: z.array(z.string()).nullish(),
  type: z.string(),
  uicontrol_contrast_pairing: z.array(z.string()).nullish(),
  visibility: z.literal("public"),
});

export const tokenSchema = z.strictObject({
  $description: z.string().optional(),
  $extensions: z.object({ "app.insert": z.json() }).optional(),
  $type: z.enum(["color", "dimension", "fontFamily", "fontWeight", "number", "shadow"]),
  $value: z.json(),
});

export const sourceSchema = z.strictObject({
  private: z.record(z.string(), tokenSchema),
  tokens: z.record(z.string(), tokenSchema),
});

export const dimensionSchema = z.strictObject({ unit: z.enum(["px", "rem"]), value: z.number() });

const entry = { description: z.string().nullable(), metadata: metadataSchema };

const companionThemeSchema = z.strictObject({
  css: z.record(z.string(), z.strictObject({ ...entry, value: z.string() })),
  negative: z.record(z.string(), z.strictObject({ ...entry, negate: z.string() })),
});

export const companionSchema = z.strictObject({
  dark: companionThemeSchema,
  light: companionThemeSchema,
});

export type Metadata = z.infer<typeof metadataSchema>;

export type TokenSource = z.infer<typeof sourceSchema>;

export type CompanionTheme = z.infer<typeof companionThemeSchema>;

export type Dimension = z.infer<typeof dimensionSchema>;
