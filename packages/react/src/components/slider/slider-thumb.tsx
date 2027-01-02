"use client";

import { useContext, type JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Indicator, SliderContext } from "./slider-context.ts";

const FocusLayer = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    "&[data-focused]::after": {
      borderRadius: "inherit",
      boxShadow: "shadowFocus",
      content: '""',
      inset: "0",
      outline: "2px solid transparent",
      outlineOffset: "2px",
      pointerEvents: "none",
      position: "absolute",
    },
    borderRadius: { base: "borderRadiusCircle" },
    position: "relative",
  },
});

const Root = /* @__PURE__ */ styled(Indicator, {
  base: {
    borderRadius: { base: "borderRadiusCircle" },
    height: { base: "sizeBase50" },
    width: { base: "sizeBase50" },
  },
});

export type SliderThumbProps = Omit<BoxProps, "as" | "children" | "dangerouslySetInnerHTML">;

export function SliderThumb(props: SliderThumbProps): JSX.Element {
  const { element, focused, sliderState } = useContext(SliderContext);

  return (
    <FocusLayer
      borderRadius={props.borderRadius ?? props.rounded}
      data-focused={focused || undefined}
      style={{ borderRadius: props.style?.borderRadius }}
    >
      <Root data-paste-element={element + "_THUMB"} sliderState={sliderState} {...props} />
    </FocusLayer>
  );
}
