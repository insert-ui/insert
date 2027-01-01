import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import type { Target } from "../../styling/primitive.ts";
import type { StyleProps } from "../../styling/style-props.ts";
import { Box, type BoxProps } from "../box/index.ts";

export type DetailTextProps<C extends Target = "div"> = BoxProps<C>;

const Detail = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    color: { base: "colorTextWeak" },
    fontSize: { base: "fontSize20" },
    fontWeight: { base: "fontWeightMedium" },
    lineHeight: { base: "lineHeight20" },
    marginTop: { base: "space30" },
  },
});

export function DetailText<C extends Target = "div">(props: DetailTextProps<C>): JSX.Element;
export function DetailText(props: StyleProps): JSX.Element {
  return <Detail {...props} />;
}
