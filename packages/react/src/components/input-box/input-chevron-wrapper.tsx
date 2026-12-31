"use client";

import { createContext, type JSX, type ReactNode, use } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import type { TextColorToken } from "../../tokens/types.ts";
import { Box, type BoxProps } from "../box/index.ts";
import type { InputBoxVariant } from "./input-box.tsx";

const appearances = {
  default: { backgroundColor: "colorBackgroundBodyElevation", color: "colorTextIcon" },
  disabled: { backgroundColor: "colorBackground", color: "colorTextWeaker" },
  inverse: { backgroundColor: "colorBackgroundInverseElevation", color: "colorTextIconInverse" },
  inverseDisabled: { backgroundColor: "colorBackgroundInverse", color: "colorTextInverseWeakest" },
  inverseReadOnly: {
    backgroundColor: "colorBackgroundInverseElevation",
    color: "colorTextInverseWeakest",
  },
  readOnly: { backgroundColor: "colorBackgroundBodyElevation", color: "colorTextWeaker" },
} as const;

type Appearance = keyof typeof appearances;

export const InputBoxContext = /* @__PURE__ */ createContext<Appearance | null>(null);

export function chevronAppearance(
  variant: InputBoxVariant,
  disabled: boolean,
  readOnly: boolean,
): Appearance {
  if (disabled) {
    return variant === "inverse" ? "inverseDisabled" : "disabled";
  }

  if (readOnly) {
    return variant === "inverse" ? "inverseReadOnly" : "readOnly";
  }

  return variant;
}

export type InputChevronWrapperProps = Omit<BoxProps, "as" | "children"> & {
  children: NonNullable<ReactNode>;
};

export function getInputChevronIconColor(
  variant: InputBoxVariant = "default",
  disabled = false,
  readOnly = false,
): TextColorToken {
  return appearances[chevronAppearance(variant, disabled, readOnly)].color;
}

const chevronStyles = /* @__PURE__ */ cva({
  base: {
    alignItems: "center",
    borderRadius: "borderRadius20",
    cursor: "pointer",
    display: "inline-flex",
    pointerEvents: "none",
    position: "absolute",
    right: "token(spacings.space30)",
    top: "[50%]",
    transform: "translateY(-50%)",
    zIndex: "zIndex10",
  },
  variants: { appearanceState: appearances },
});

const Chevron = /* @__PURE__ */ styled(Box<"div">, chevronStyles);

export function InputChevronWrapper(props: InputChevronWrapperProps): JSX.Element {
  const context = use(InputBoxContext);

  if (!context) {
    throw new Error("InputChevronWrapper must be used within an InputBox.");
  }

  return <Chevron {...props} appearanceState={context} />;
}
