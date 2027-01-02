import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import type { Target } from "../../styling/primitive.ts";
import { Box, type BoxProps } from "../box/index.ts";

type InputType = "checkbox" | "radio" | "file";

export type SiblingBoxProps<C extends Target = "div"> = BoxProps<C> & { type?: InputType };

export const SiblingIndicator = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: { base: "center" },
    display: { base: "inline-flex" },
    flexShrink: { base: 0 },
    justifyContent: { base: "center" },
    transition: { base: "all 120ms" },
  },
});

export function SiblingBox<C extends Target = "div">(props: SiblingBoxProps<C>): JSX.Element;
export function SiblingBox({ type = "checkbox", ...props }: { type?: InputType }) {
  return <SiblingIndicator aria-hidden="true" {...props} data-sibling-input={type} />;
}
