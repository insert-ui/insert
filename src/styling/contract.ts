import type { Properties } from "csstype";
import type { Theme } from "../tokens/types.ts";
import type { states } from "./states.ts";

export const expand = {
  "-webkit-opacity": ["opacity"],
  "-webkit-text-fill-color": ["WebkitTextFillColor"],
  borderColor: ["borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor"],
  borderRadius: [
    "borderTopLeftRadius",
    "borderTopRightRadius",
    "borderBottomLeftRadius",
    "borderBottomRightRadius",
  ],
  borderWidth: ["borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth"],
  gap: ["rowGap", "columnGap"],
  margin: ["marginTop", "marginRight", "marginBottom", "marginLeft"],
  marginX: ["marginLeft", "marginRight"],
  marginY: ["marginTop", "marginBottom"],
  padding: ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"],
  paddingX: ["paddingLeft", "paddingRight"],
  paddingY: ["paddingTop", "paddingBottom"],
  size: ["width", "height"],
} as const;

type PropertyName = keyof Properties | keyof typeof expand | `--${string}`;

export const categories = {
  backgroundColor: "backgroundColors",
  blockSize: "sizings",
  borderBlockColor: "borderColors",
  borderBlockEndColor: "borderColors",
  borderBlockEndWidth: "borderWidths",
  borderBlockStartColor: "borderColors",
  borderBlockStartWidth: "borderWidths",
  borderBlockWidth: "borderWidths",
  borderBottomColor: "borderColors",
  borderBottomLeftRadius: "radii",
  borderBottomRightRadius: "radii",
  borderBottomWidth: "borderWidths",
  borderColor: "borderColors",
  borderEndEndRadius: "radii",
  borderEndStartRadius: "radii",
  borderInlineColor: "borderColors",
  borderInlineEndColor: "borderColors",
  borderInlineEndWidth: "borderWidths",
  borderInlineStartColor: "borderColors",
  borderInlineStartWidth: "borderWidths",
  borderInlineWidth: "borderWidths",
  borderLeftColor: "borderColors",
  borderLeftWidth: "borderWidths",
  borderRadius: "radii",
  borderRightColor: "borderColors",
  borderRightWidth: "borderWidths",
  borderStartEndRadius: "radii",
  borderStartStartRadius: "radii",
  borderTopColor: "borderColors",
  borderTopLeftRadius: "radii",
  borderTopRightRadius: "radii",
  borderTopWidth: "borderWidths",
  borderWidth: "borderWidths",
  boxShadow: "boxShadows",
  color: "textColors",
  colorScheme: "colorSchemes",
  columnGap: "spacings",
  fontFamily: "fonts",
  fontSize: "fontSizes",
  fontWeight: "fontWeights",
  gap: "spacings",
  gridColumnGap: "spacings",
  gridGap: "spacings",
  gridRowGap: "spacings",
  height: "sizings",
  inlineSize: "sizings",
  lineHeight: "lineHeights",
  margin: "spacings",
  marginBlock: "spacings",
  marginBlockEnd: "spacings",
  marginBlockStart: "spacings",
  marginBottom: "spacings",
  marginInline: "spacings",
  marginInlineEnd: "spacings",
  marginInlineStart: "spacings",
  marginLeft: "spacings",
  marginRight: "spacings",
  marginTop: "spacings",
  marginX: "spacings",
  marginY: "spacings",
  maxBlockSize: "sizings",
  maxHeight: "sizings",
  maxInlineSize: "sizings",
  maxWidth: "sizings",
  minBlockSize: "sizings",
  minHeight: "sizings",
  minInlineSize: "sizings",
  minWidth: "sizings",
  padding: "spacings",
  paddingBlock: "spacings",
  paddingBlockEnd: "spacings",
  paddingBlockStart: "spacings",
  paddingBottom: "spacings",
  paddingInline: "spacings",
  paddingInlineEnd: "spacings",
  paddingInlineStart: "spacings",
  paddingLeft: "spacings",
  paddingRight: "spacings",
  paddingTop: "spacings",
  paddingX: "spacings",
  paddingY: "spacings",
  rowGap: "spacings",
  size: "sizings",
  width: "sizings",
  zIndex: "zIndices",
} as const satisfies Partial<Record<PropertyName, keyof Theme>>;

type Value<K extends PropertyName> = K extends keyof typeof categories
  ? keyof Theme[(typeof categories)[K]]
  : K extends keyof Properties
    ? Properties[K]
    : K extends keyof typeof expand
      ? Properties[(typeof expand)[K][number]]
      : string | number;

type Responsive<T> = T | ReadonlyArray<T | null | undefined>;

export type StyleProps = { [K in PropertyName]?: Responsive<Value<K>> } & {
  [K in keyof typeof states]?: StyleProps;
};

export function longhands(key: string): ReadonlyArray<string> {
  // SAFETY: The own property check excludes inherited and unknown names.
  return Object.hasOwn(expand, key) ? expand[key as keyof typeof expand] : [key];
}
