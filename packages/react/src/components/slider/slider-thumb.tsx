"use client";

import { useContext, type JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import type { BoxProps } from "../box/index.ts";
import { Indicator, SliderContext } from "./slider-context.ts";

const Root = /* @__PURE__ */ styled(Indicator, {
  base: {
    "&[data-focused]": {
      outline: "3px solid token(borderColors.colorBorderPrimary)",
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
