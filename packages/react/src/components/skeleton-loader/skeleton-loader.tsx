import type { JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type SkeletonLoaderProps = Omit<BoxProps, "as" | "children" | "dangerouslySetInnerHTML">;

const defaultHeight = { ":where(&)": { height: "sizeIcon20" } } as const;

const placeholderStyles = /* @__PURE__ */ cva({
  base: {
    ...defaultHeight,
    "&::after": {
      "@media (prefers-reduced-motion: reduce)": { display: "none" },
      animation: "insertSkeletonLoader 4.5s cubic-bezier(0.06, 0.42, 0.57, 0.89) infinite",
      backgroundImage:
        "linear-gradient(90deg, transparent, token(backgroundColors.colorBackground) 40%, token(backgroundColors.colorBackground) 60%, transparent)",
      content: '""',
      inset: "0",
      position: "absolute",
    },
    backgroundColor: { base: "colorBackgroundStrong" },
    borderRadius: { base: "borderRadius20" },
    overflow: { base: "hidden" },
    pointerEvents: { base: "none" },
    position: { base: "relative" },
    userSelect: { base: "none" },
  },
});

const Placeholder = /* @__PURE__ */ styled(Box<"div">, placeholderStyles);

export function SkeletonLoader(props: SkeletonLoaderProps): JSX.Element {
  return <Placeholder aria-busy="true" {...props} />;
}
