"use client";

import type { JSX } from "react";
import { Menu as AriaMenu } from "react-aria-components/Menu";
import { Box, type BoxProps } from "../box/index.ts";

export type MenuProps<T = object> = Omit<BoxProps<typeof AriaMenu<T>>, "as">;

export function Menu<T extends object>(props: MenuProps<T>): JSX.Element {
  return (
    <Box
      as={AriaMenu<T>}
      backgroundColor="colorBackgroundWeaker"
      borderRadius="borderRadius30"
      boxShadow="shadowElevation10"
      maxHeight="size50"
      maxWidth="size30"
      minWidth="size20"
      outline="none"
      overflowY="auto"
      paddingY="space30"
      {...props}
    />
  );
}
