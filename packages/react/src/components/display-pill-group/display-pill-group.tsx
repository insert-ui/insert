import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type DisplayPillGroupProps = Omit<BoxProps<"ul">, "as" | "children"> & {
  "aria-label": string;
  children: ReactNode;
  element?: string;
};

const List = /* @__PURE__ */ styled(Box<"ul">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    display: { base: "flex" },
    flexWrap: { base: "wrap" },
    gap: { base: "space20" },
    margin: { base: "space0" },
    padding: { base: "space0" },
  },
});

export function DisplayPillGroup({
  element = "DISPLAY_PILL_GROUP",
  ...props
}: DisplayPillGroupProps): JSX.Element {
  return <List role="list" {...props} as="ul" data-paste-element={element} />;
}
