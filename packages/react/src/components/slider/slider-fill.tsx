"use client";

import { useContext, type JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import type { BoxProps } from "../box/index.ts";
import { Indicator, SliderContext } from "./slider-context.ts";

const Root = /* @__PURE__ */ styled(Indicator, {
  base: {
    borderRadius: { base: "borderRadius20" },
    insetBlock: "0",
    insetInlineStart: "0",
    position: "absolute",
  },
});

export type SliderFillProps = Omit<
  BoxProps,
  "as" | "children" | "dangerouslySetInnerHTML" | "width" | "w"
>;

export function SliderFill({ style, ...props }: SliderFillProps): JSX.Element {
  const { element, percent, sliderState } = useContext(SliderContext);

  return (
    <Root
      data-paste-element={element + "_TRACK_FILL"}
      sliderState={sliderState}
      {...props}
      style={{ ...style, width: percent * 100 + "%" }}
    />
  );
}
