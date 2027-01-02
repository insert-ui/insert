"use client";

import { createContext, type JSX } from "react";
import { Box, type BoxProps } from "../box/index.ts";
import { ScrollRow } from "./scroll-row.tsx";

export type InPageNavigationProps = Omit<BoxProps<"nav">, "as"> & {
  "aria-label": string;
  element?: string;
  hideBottomBorder?: boolean;
  orientation?: "horizontal" | "vertical";
  variant?: "default" | "inverse" | "fullWidth" | "inverse_fullWidth";
};

export const NavigationAppearance = /* @__PURE__ */ createContext({
  fullWidth: false,
  inverse: false,
  vertical: false,
});

export function InPageNavigation({
  children,
  element = "IN_PAGE_NAVIGATION",
  hideBottomBorder = false,
  orientation = "horizontal",
  variant = "default",
  ...props
}: InPageNavigationProps): JSX.Element {
  const vertical = orientation === "vertical";
  const fullWidth = variant === "fullWidth" || variant === "inverse_fullWidth";
  const inverse = variant === "inverse" || variant === "inverse_fullWidth";
  const scrollable = !vertical && !fullWidth;

  const list = (
    <Box
      as="ul"
      borderBottomColor={inverse ? "colorBorderInverseWeaker" : "colorBorderWeaker"}
      borderBottomStyle={vertical || hideBottomBorder ? "none" : "solid"}
      borderBottomWidth="borderWidth10"
      columnGap={scrollable ? "space50" : "space0"}
      data-element={`${element}_ITEMS`}
      display="flex"
      flexDirection={vertical ? "column" : "row"}
      flexGrow={1}
      flexShrink={0}
      listStyleType="none"
      margin="space0"
      padding="space0"
      rowGap="space20"
    >
      {children}
    </Box>
  );

  return (
    <NavigationAppearance.Provider value={{ fullWidth, inverse, vertical }}>
      <Box
        as="nav"
        data-element={element}
        marginBottom={vertical ? undefined : "space60"}
        {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none!" } }}
        {...props}
      >
        {scrollable ? (
          <ScrollRow element={element} inverse={inverse}>
            {list}
          </ScrollRow>
        ) : (
          list
        )}
      </Box>
    </NavigationAppearance.Provider>
  );
}
