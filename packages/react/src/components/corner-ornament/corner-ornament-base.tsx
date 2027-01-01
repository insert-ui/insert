"use client";

import { useId, type JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { useCornerOrnament } from "./corner-ornament-context.ts";

export type CornerOrnamentBaseProps = Omit<BoxProps, "as"> & { element?: string };

const badge = {
  bottom_end: "M1.05-.05h-1.1v1.1h.593A.375.375 0 0 1 .875.5h.1c.026 0 .05.003.075.007V-.05Z",
  top_end: "M.543-.05A.375.375 0 0 0 .875.5h.1c.026 0 .05-.003.075-.008v.558h-1.1v-1.1h.593Z",
};

const round = {
  bottom_end: "M1.05-.05h-1.1v1.1h.613A.35.35 0 0 1 1.05.563V-.05Z",
  top_end: "M1.05.437A.35.35 0 0 1 .563-.05H-.05v1.1h1.1V.437Z",
};

// Both insets point left in RTL, so the empty mask container has zero width.
const Mask = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    "@container ornament-mask (width: 0px)": {
      "& > svg > defs > mask > path": { transform: "translateX(1px) scaleX(-1)" },
    },
    containerName: "ornament-mask",
    containerType: "inline-size",
    display: "flex",
    insetInlineEnd: "0",
    left: "0",
    pointerEvents: "none",
    position: "absolute",
  },
});

const styles = /* @__PURE__ */ cva({
  base: {
    "&:has(:focus-visible)": { maskImage: "none" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "flex" },
    maskImage: { base: "var(--ornament-mask)" },
  },
  variants: {
    baseSize: {
      sizeIcon100: { size: { base: "sizeIcon100" } },
      sizeIcon110: { size: { base: "sizeIcon110" } },
      sizeIcon20: { size: { base: "sizeIcon20" } },
      sizeIcon30: { size: { base: "sizeIcon30" } },
      sizeIcon40: { size: { base: "sizeIcon40" } },
      sizeIcon50: { size: { base: "sizeIcon50" } },
      sizeIcon60: { size: { base: "sizeIcon60" } },
      sizeIcon70: { size: { base: "sizeIcon70" } },
      sizeIcon80: { size: { base: "sizeIcon80" } },
      sizeIcon90: { size: { base: "sizeIcon90" } },
    },
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, styles);

export function CornerOrnamentBase({
  children,
  element = "CORNER_ORNAMENT_BASE",
  style,
  ...props
}: CornerOrnamentBaseProps): JSX.Element {
  const id = useId();
  const { cornerOrnamentType, position, size } = useCornerOrnament();
  const paths = cornerOrnamentType === "badge" ? badge : round;
  const mask = { "--ornament-mask": `url("#${id}")`, ...style };

  return (
    <>
      <Mask>
        <svg aria-hidden="true" height="0" width="0">
          <defs>
            <mask id={id} maskContentUnits="objectBoundingBox">
              <path d={paths[position]} fill="white" />
            </mask>
          </defs>
        </svg>
      </Mask>
      <Root baseSize={size} data-paste-element={element} style={mask} {...props}>
        {children}
      </Root>
    </>
  );
}
