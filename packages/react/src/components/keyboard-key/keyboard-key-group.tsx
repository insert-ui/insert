"use client";

import { createContext, type JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export interface CombinationState {
  activeKeys?: Array<string>;
  disabled?: boolean;
  enablePressStyles?: boolean;
  variant?: "default" | "inverse";
}

export type KeyboardKeyGroupProps = Omit<BoxProps, "as"> & CombinationState;

export const KeyboardKeyContext = /* @__PURE__ */ createContext<CombinationState>({});

const Group = /* @__PURE__ */ styled(Box<"div">, {
  base: { columnGap: { base: "space20" }, display: { base: "inline-flex" } },
});

export function KeyboardKeyGroup({
  activeKeys,
  disabled = false,
  enablePressStyles = false,
  variant = "default",
  ...props
}: KeyboardKeyGroupProps): JSX.Element {
  return (
    <KeyboardKeyContext value={{ activeKeys, disabled, enablePressStyles, variant }}>
      <Group {...props} />
    </KeyboardKeyContext>
  );
}
