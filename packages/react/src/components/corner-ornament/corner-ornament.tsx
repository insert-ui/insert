"use client";

import type { JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { useCornerOrnament } from "./corner-ornament-context.ts";

export type CornerOrnamentProps = Omit<BoxProps, "as"> & { element?: string };

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "flex" },
    // With both insets and a fixed width, the containing block's direction selects the start edge.
    insetInline: { base: "var(--ornament-start)" },
    pointerEvents: { base: "none" },
    position: { base: "absolute" },
    top: { base: "var(--ornament-top)" },
    width: { base: "[max-content]" },
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, styles);

export function CornerOrnament({
  element = "CORNER_ORNAMENT",
  style,
  ...props
}: CornerOrnamentProps): JSX.Element {
  const { start, top } = useCornerOrnament();

  const placement = {
    "--ornament-start": `${start / 16}rem`,
    "--ornament-top": `${top / 16}rem`,
    ...style,
  };

  return <Root data-paste-element={element} style={placement} {...props} />;
}
