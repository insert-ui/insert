"use client";

import { useContext, type JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import type { BoxProps } from "../box/index.ts";
import { Indicator, SliderContext } from "./slider-context.ts";

const Root = /* @__PURE__ */ styled(Indicator, {
  base: {
    "&[data-focused]": {
      // Add the theme ring to the thumb’s own shadows without moving or replacing them.
      animation: "insertSliderFocus 0s forwards",
      animationComposition: "add",
      outline: "2px solid var(--insert-slider-outline, token(borderColors.colorBorderPrimary))",
      outlineOffset: "2px",
    },
    borderRadius: { base: "borderRadiusCircle" },
    height: { base: "sizeBase50" },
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
