"use client";

import { createContext } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box } from "../box/index.ts";

const styles = /* @__PURE__ */ cva({
  variants: {
    sliderState: {
      active: { backgroundColor: "colorBackgroundPrimary" },
      default: { backgroundColor: "colorBackgroundPrimaryStronger" },
      disabled: { backgroundColor: "colorBackgroundStrong" },
      error: { backgroundColor: "colorBackgroundError" },
      errorHover: { backgroundColor: "colorBackgroundErrorStrong" },
    },
  },
});

export const Indicator = /* @__PURE__ */ styled(Box<"div">, styles);

export const SliderContext = createContext<{
  element: string;
  focused: boolean;
  percent: number;
  sliderState: (typeof styles.variantMap.sliderState)[number];
}>({ element: "SLIDER", focused: false, percent: 0, sliderState: "default" });
