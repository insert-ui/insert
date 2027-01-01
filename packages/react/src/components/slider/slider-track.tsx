"use client";

import { useContext, type JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { SliderContext } from "./slider-context.ts";

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    backgroundColor: { base: "colorBackgroundStrong" },
    borderColor: { base: "colorBorderStrong" },
    borderRadius: { base: "borderRadius20" },
    borderWidth: { base: "borderWidth10" },
    height: { base: "sizeBase10" },
  },
});

export type SliderTrackProps = Omit<BoxProps, "as" | "children" | "dangerouslySetInnerHTML">;

export function SliderTrack(props: SliderTrackProps): JSX.Element {
  const { element, sliderState } = useContext(SliderContext);

  return (
    <Root
      borderStyle={sliderState === "disabled" ? "none" : "solid"}
      data-paste-element={element + "_TRACK_BACKGROUND"}
      {...props}
    />
  );
}
