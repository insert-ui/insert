"use client";

import type { JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { CornerOrnamentContext, offsets, type Placement } from "./corner-ornament-context.ts";

export type CornerOrnamentContainerProps = Omit<BoxProps, "as" | "position" | "size"> &
  Placement & { element?: string };

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "inline-block" },
    position: { base: "relative" },
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, styles);

export function CornerOrnamentContainer({
  children,
  element = "CORNER_ORNAMENT_CONTAINER",
  position = "bottom_end",
  ...props
}: CornerOrnamentContainerProps): JSX.Element {
  const { cornerOrnamentType, size, ...rest } = props;

  const sizes: Partial<Record<Placement["size"], readonly [number, number]>> =
    offsets[cornerOrnamentType];

  const offset = sizes[size];

  if (!offset) {
    throw new Error(`Unsupported ${cornerOrnamentType} ornament size: ${size}`);
  }

  const [start, top] = offset;

  return (
    <CornerOrnamentContext.Provider
      value={{
        cornerOrnamentType,
        position,
        size,
        start,
        top: position === "top_end" ? top : start,
      }}
    >
      <Root data-paste-element={element} {...rest}>
        <Box position="relative">{children}</Box>
      </Root>
    </CornerOrnamentContext.Provider>
  );
}
