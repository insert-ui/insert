import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type TimelineProps = Omit<BoxProps<"ol">, "as"> & { element?: string };

const List = /* @__PURE__ */ styled(Box<"ol">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    listStyleType: { base: "none" },
    margin: { base: "space0" },
    padding: { base: "space0" },
  },
});

export function Timeline({ element = "TIMELINE", ...props }: TimelineProps): JSX.Element {
  return <List role="list" {...props} as="ol" data-paste-element={element} />;
}
