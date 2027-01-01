"use client";

import { type JSX, useContext } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { KeyboardKeyContext } from "./keyboard-key-group.tsx";

export type KeyboardKeyProps = Omit<BoxProps<"kbd">, "as"> & { keyEvent?: string };

const keyStyles = /* @__PURE__ */ cva({
  base: {
    borderRadius: "borderRadius20",
    borderStyle: "solid",
    borderWidth: "borderWidth10",
    display: "inline-flex",
    fontFamily: "fontFamilyText",
    justifyContent: "center",
    minWidth: "sizeBase60",
    paddingX: "space20",
    width: "[fit-content]",
  },
  compoundVariants: [
    { css: { boxShadow: "shadowBorderBottomWeak" }, state: "default", variant: "default" },
    { css: { boxShadow: "shadowBorderBottomInverseWeaker" }, state: "default", variant: "inverse" },
    {
      css: { borderColor: "colorBorderWeakest", color: "colorTextWeak" },
      state: "disabled",
      variant: "default",
    },
    {
      css: { borderColor: "colorBorderInverseWeakest", color: "colorTextInverseWeak" },
      state: "disabled",
      variant: "inverse",
    },
    { css: { backgroundColor: "colorBackgroundStrong" }, state: "pressed", variant: "default" },
    {
      css: { backgroundColor: "colorBackgroundInverseStronger" },
      state: "pressed",
      variant: "inverse",
    },
  ],
  variants: {
    state: { default: {}, disabled: {}, pressed: {} },
    variant: {
      default: { backgroundColor: "colorBackgroundWeak", borderColor: "colorBorderWeak" },
      inverse: {
        backgroundColor: "colorBackgroundInverse",
        borderColor: "colorBorderInverseWeaker",
        color: "colorTextInverse",
      },
    },
  },
});

const Key = /* @__PURE__ */ styled(Box<"kbd">, keyStyles);

export function KeyboardKey({ keyEvent, ...props }: KeyboardKeyProps): JSX.Element {
  const {
    activeKeys,
    disabled,
    enablePressStyles,
    variant = "default",
  } = useContext(KeyboardKeyContext);

  const pressed =
    enablePressStyles &&
    keyEvent &&
    activeKeys?.some((key) => key.toLowerCase() === keyEvent.toLowerCase());

  return (
    <Key
      {...props}
      as="kbd"
      state={disabled ? "disabled" : pressed ? "pressed" : "default"}
      variant={variant}
    />
  );
}
