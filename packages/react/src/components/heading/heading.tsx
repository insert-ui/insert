import type { JSX } from "react";
import { cva, type RecipeVariant } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Text, type TextProps } from "../text/index.ts";

export const headingStyles = /* @__PURE__ */ cva({
  base: {
    display: { base: "block" },
    fontWeight: { base: "fontWeightSemibold" },
    letterSpacing: { base: "-0.02em" },
  },
  defaultVariants: { variant: "heading20" },
  variants: {
    variant: {
      heading10: {
        fontSize: { base: "fontSize90" },
        lineHeight: { base: "lineHeight90" },
        marginBottom: { base: "space70" },
      },
      heading20: {
        fontSize: { base: "fontSize70" },
        lineHeight: { base: "lineHeight70" },
        marginBottom: { base: "space60" },
      },
      heading30: {
        fontSize: { base: "fontSize60" },
        lineHeight: { base: "lineHeight60" },
        marginBottom: { base: "space50" },
      },
      heading40: {
        fontSize: { base: "fontSize40" },
        lineHeight: { base: "lineHeight40" },
        marginBottom: { base: "space30" },
      },
      heading50: {
        fontSize: { base: "fontSize30" },
        lineHeight: { base: "lineHeight30" },
        marginBottom: { base: "space30" },
      },
      heading60: {
        fontSize: { base: "fontSize20" },
        lineHeight: { base: "lineHeight20" },
        marginBottom: { base: "space30" },
      },
    },
  },
});

export type AsTags = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div" | "label" | "span" | "header";

export type HeadingVariants = RecipeVariant<typeof headingStyles>["variant"];

export type HeadingProps = TextProps<AsTags> & { as: AsTags; variant: HeadingVariants };

const HeadingRoot = /* @__PURE__ */ styled(Text<"div">, headingStyles);

export function Heading(props: HeadingProps): JSX.Element;
export function Heading(props: { variant: HeadingVariants }): JSX.Element {
  return <HeadingRoot {...props} />;
}
