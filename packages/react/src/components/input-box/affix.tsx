import type { ReactNode } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import type { InputBoxVariant } from "./input-box.tsx";

export type AffixProps = Omit<BoxProps, "as" | "children"> & {
  children: NonNullable<ReactNode>;
  disabled?: boolean;
  variant?: InputBoxVariant;
};

const affixStyles = /* @__PURE__ */ cva({
  base: {
    alignItems: "flex-start",
    display: "flex",
    lineHeight: "lineHeight20",
    padding: "space30",
  },
  variants: {
    side: {
      after: { borderBottomRightRadius: "borderRadius30", borderTopRightRadius: "borderRadius30" },
      before: { borderBottomLeftRadius: "borderRadius30", borderTopLeftRadius: "borderRadius30" },
    },
    variant: {
      default: { backgroundColor: "colorBackgroundBodyElevation" },
      disabled: {},
      inverse: { backgroundColor: "colorBackgroundInverseElevation" },
    },
  },
});

export const Affix = /* @__PURE__ */ styled(Box<"div">, affixStyles);
