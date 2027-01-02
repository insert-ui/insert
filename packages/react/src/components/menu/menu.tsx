"use client";

import type { ComponentPropsWithRef, JSX } from "react";
import { Menu as AriaMenu, type MenuProps as AriaMenuProps } from "react-aria-components/Menu";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "../../../styled-system/css/index.js";
import { Box, type BoxProps } from "../box/index.ts";

import { InMenuSection } from "./menu-section.tsx";

export type MenuProps<T = object> = Omit<BoxProps<typeof AriaMenu<T>>, "as" | "className"> &
  Pick<AriaMenuProps<T>, "className">;

type SurfaceProps<T extends object> = Omit<
  ComponentPropsWithRef<typeof AriaMenu<T>>,
  "className"
> & {
  className?: string;
  menuClassName?: AriaMenuProps<T>["className"];
};

function Surface<T extends object>({
  className,
  menuClassName,
  ...props
}: SurfaceProps<T>): JSX.Element {
  return (
    <AriaMenu<T>
      {...props}
      className={composeRenderProps(menuClassName, (name) => cx(className, name))}
    />
  );
}

export function Menu<T extends object>({ className, ...props }: MenuProps<T>): JSX.Element {
  return (
    <InMenuSection value={false}>
      <Box
        as={Surface<T>}
        backgroundColor="colorBackgroundWeaker"
        borderRadius="borderRadius30"
        boxShadow="shadowElevation10"
        maxHeight="size50"
        maxWidth="size30"
        menuClassName={className}
        minWidth="size20"
        outline="none"
        overflowY="auto"
        paddingY="space30"
        {...props}
      />
    </InMenuSection>
  );
}
