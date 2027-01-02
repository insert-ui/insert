"use client";

import { useContext, type JSX, type ReactNode } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { secureExternalLink } from "../anchor/index.ts";
import { Box, type BoxProps } from "../box/index.ts";
import { NavigationAppearance } from "./in-page-navigation.tsx";

export type InPageNavigationItemProps = Omit<BoxProps<"a">, "as" | "aria-current" | "children"> & {
  children: NonNullable<ReactNode>;
  currentPage?: boolean;
  element?: string;
  href: string;
};

const linkStyles = /* @__PURE__ */ cva({
  base: {
    _focus: { outline: "2px solid transparent" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    borderColor: "[transparent]",
    borderStartEndRadius: "borderRadius30",
    display: "block",
    fontSize: "fontSize30",
    fontWeight: "fontWeightMedium",
    lineHeight: "lineHeight30",
    overflow: "hidden",
    textDecoration: "none",
    textOverflow: "ellipsis",
    transition: "border-color 100ms ease, color 100ms ease",
  },
  variants: {
    axis: {
      horizontal: {
        borderBottomStyle: "solid",
        borderBottomWidth: "borderWidth10",
        borderStartStartRadius: "borderRadius30",
        paddingX: "space30",
        paddingY: "space40",
        textAlign: "center",
        whiteSpace: "nowrap",
      },
      vertical: {
        borderEndEndRadius: "borderRadius30",
        borderInlineStartStyle: "solid",
        borderInlineStartWidth: "borderWidth10",
        overflowWrap: "anywhere",
        paddingX: "space50",
        paddingY: "space30",
        textAlign: "start",
        whiteSpace: "break-spaces",
      },
    },
    tone: {
      inverse: {
        _focus: { boxShadow: "shadowFocusInverseInset" },
        _hover: { borderColor: "colorBorderInverse", color: "colorTextInverseWeak" },
        color: "colorTextInverseWeak",
      },
      normal: {
        _focus: { boxShadow: "shadowFocusInset" },
        _hover: { borderColor: "colorBorderPrimaryStronger", color: "colorTextLinkStronger" },
        color: "colorTextWeak",
      },
    },
  },
});

const Link = /* @__PURE__ */ styled(Box<"a">, linkStyles);

export function InPageNavigationItem({
  children,
  currentPage = false,
  element = "IN_PAGE_NAVIGATION_ITEM",
  hidden,
  href,
  ...props
}: InPageNavigationItemProps): JSX.Element {
  const { fullWidth, inverse, vertical } = useContext(NavigationAppearance);

  return (
    <Box
      as="li"
      data-element={element}
      flex={fullWidth && !vertical ? "1 1 0" : undefined}
      hidden={hidden}
      marginBottom={vertical ? "space20" : undefined}
      minWidth="size0"
    >
      <Link
        as="a"
        {...secureExternalLink(href)}
        aria-current={currentPage ? "page" : undefined}
        axis={vertical ? "vertical" : "horizontal"}
        borderColor={
          currentPage ? (inverse ? "colorBorderInverseStrong" : "colorBorderPrimary") : undefined
        }
        color={currentPage ? (inverse ? "colorTextInverse" : "colorTextLink") : undefined}
        data-element={`${element}_ANCHOR`}
        hidden={hidden}
        href={href}
        minWidth={fullWidth || vertical ? "size0" : "sizeSquare130"}
        tone={inverse ? "inverse" : "normal"}
        {...props}
      >
        {children}
      </Link>
    </Box>
  );
}
