"use client";

import type { JSX, ReactNode } from "react";
import { cva, type RecipeVariant } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { ActionElement, AnchorElement, type PressEvents } from "../button/button-element.tsx";

declare const process: { env: { NODE_ENV?: string } };

export type PaginationButtonProps = PressEvents &
  (
    | (Omit<BoxProps<"button">, "as"> & { as?: "button"; href?: never })
    | (Omit<BoxProps<"a">, "as" | "href"> & { as: "a"; disabled?: boolean; href: string })
  );

const styles = /* @__PURE__ */ cva({
  base: {
    _active: { textDecoration: "none" },
    _focus: { boxShadow: "shadowFocus", textDecoration: "none" },
    _hover: { color: "colorTextLinkStronger", cursor: "pointer", textDecoration: "none" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    appearance: "none",
    background: "none",
    fontFamily: "inherit",
    fontSize: "fontSize30",
    fontVariantNumeric: "tabular-nums",
    fontWeight: "fontWeightNormal",
    lineHeight: "lineHeight30",
    margin: "space0",
    outline: "none",
    position: "relative",
    textDecoration: "none",
  },
  variants: {
    current: {
      false: {
        _hover: { boxShadow: "shadowBorderPrimaryStronger" },
        borderColor: "[transparent]",
        color: "colorTextWeak",
      },
      true: {
        _hover: { borderColor: "colorBorderPrimaryStronger" },
        backgroundColor: "colorBackgroundPrimaryWeakest",
        borderColor: "colorBorderPrimary",
        color: "colorTextLink",
      },
    },
    kind: {
      arrow: {
        _focus: { color: "colorTextLinkStronger" },
        alignItems: "center",
        border: "none",
        color: "colorText",
        display: "flex",
        gap: "space30",
        padding: "space0",
        transition:
          "box-shadow 100ms ease-in, color 100ms ease-in, opacity 150ms ease-in, visibility 150ms ease-in",
      },
      number: {
        _focus: { borderColor: "[transparent]", color: "colorTextLink" },
        _hover: { backgroundColor: "colorBackgroundPrimaryWeakest" },
        borderRadius: "borderRadius20",
        borderStyle: "solid",
        borderWidth: "borderWidth10",
        display: "inline-block",
        paddingBlock: "space20",
        paddingInline: "space30",
        transition:
          "background-color 100ms ease-in, border-color 100ms ease-in, box-shadow 100ms ease-in, color 100ms ease-in",
      },
    },
  },
});

const Action = /* @__PURE__ */ styled(Box<typeof ActionElement>, styles);

const Link = /* @__PURE__ */ styled(Box<typeof AnchorElement>, styles);

export function PaginationButton(
  props: PaginationButtonProps & Partial<RecipeVariant<typeof styles>> & { children: ReactNode },
): JSX.Element {
  if (process.env.NODE_ENV !== "production" && (props.as === "a") !== Boolean(props.href)) {
    throw new Error('Pagination links need both as="a" and an href.');
  }

  if (props.as === "a") {
    const { disabled, ...link } = props;

    return (
      <Link
        {...link}
        as={AnchorElement}
        href={disabled ? undefined : link.href}
        inert={disabled || link.inert}
      />
    );
  }

  return <Action {...props} as={ActionElement} isPending={false} />;
}
