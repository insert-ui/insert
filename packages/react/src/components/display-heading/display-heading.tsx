import type { JSX } from "react";
import { cva, type RecipeVariant } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Text, type TextProps } from "../text/index.ts";

const displayHeadingStyles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "block" },
    fontFamily: { base: "fontFamilyDisplay" },
    fontWeight: { base: "fontWeightExtrabold" },
  },
  defaultVariants: { variant: "displayHeading20" },
  variants: {
    variant: {
      displayHeading10: {
        fontSize: { base: "fontSizeDisplay30" },
        lineHeight: { base: "lineHeightDisplay30" },
        marginBottom: { base: "space170" },
      },
      displayHeading20: {
        fontSize: { base: "fontSizeDisplay20" },
        lineHeight: { base: "lineHeightDisplay20" },
        marginBottom: { base: "space130" },
      },
      displayHeading30: {
        fontSize: { base: "fontSizeDisplay10" },
        lineHeight: { base: "lineHeightDisplay10" },
        marginBottom: { base: "space90" },
      },
    },
  },
});

type AsTags = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div" | "span" | "header";

type Variant = RecipeVariant<typeof displayHeadingStyles>["variant"];

export type DisplayHeadingProps = TextProps<AsTags> & { as: AsTags; variant: Variant };

const DisplayHeadingRoot = /* @__PURE__ */ styled(Text<"div">, displayHeadingStyles);

export function DisplayHeading(props: DisplayHeadingProps): JSX.Element;
export function DisplayHeading(props: { variant: Variant }): JSX.Element {
  return <DisplayHeadingRoot {...props} />;
}
