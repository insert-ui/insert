import type { JSX } from "react";
import { cva, type RecipeVariant } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Text, type TextProps } from "../text/index.ts";

export type ListProps = TextProps<"ol" | "ul">;

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    fontWeight: { base: "fontWeightNormal" },
    lineHeight: { base: "lineHeight40" },
    marginLeft: { base: "space70" },
  },
  variants: {
    listMarker: {
      "1": { listStyleType: { base: "decimal" }, marginBottom: { base: "space70" } },
      a: { listStyleType: { base: "lower-alpha" }, marginBottom: { base: "space70" } },
      A: { listStyleType: { base: "upper-alpha" }, marginBottom: { base: "space70" } },
      disc: { listStyleType: { base: "disc" }, marginBottom: { base: "space70" } },
      i: { listStyleType: { base: "lower-roman" }, marginBottom: { base: "space70" } },
      I: { listStyleType: { base: "upper-roman" }, marginBottom: { base: "space70" } },
    },
  },
});

const Root = /* @__PURE__ */ styled(Text<"div">, styles);

export function ListRoot(
  props: ListProps & { listMarker?: RecipeVariant<typeof styles>["listMarker"] },
): JSX.Element;
export function ListRoot(props: { className?: string }): JSX.Element {
  return <Root {...props} />;
}

export function List(props: ListProps): JSX.Element {
  return <ListRoot {...props} />;
}
