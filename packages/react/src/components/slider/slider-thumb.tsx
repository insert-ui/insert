"use client";

import { useContext, type JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import type { BoxProps } from "../box/index.ts";
import { Indicator, SliderContext } from "./slider-context.ts";

const Root = /* @__PURE__ */ styled(Indicator, {
  base: {
    "&[data-focused]::after": {
      borderRadius: "inherit",
      boxShadow: "shadowFocus",
      content: '""',
      inset: "0",
      outline: "2px solid transparent",
      pointerEvents: "none",
      position: "absolute",
    },
    borderRadius: { base: "borderRadiusCircle" },
    height: { base: "sizeBase50" },
    position: "relative",
    width: { base: "sizeBase50" },
  },
});

export type SliderThumbProps = Omit<BoxProps, "as" | "children" | "dangerouslySetInnerHTML">;

export function SliderThumb(props: SliderThumbProps): JSX.Element {
  const { element, focused, sliderState } = useContext(SliderContext);

  return (
    <Root
      data-focused={focused || undefined}
      data-paste-element={element + "_THUMB"}
      sliderState={sliderState}
      {...props}
    />
  );
}
