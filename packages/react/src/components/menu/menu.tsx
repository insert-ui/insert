"use client";

import type { ComponentPropsWithRef, JSX } from "react";
import { Menu as AriaMenu, type MenuProps as AriaMenuProps } from "react-aria-components/Menu";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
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

// SAFETY: These defaults add no props. Keep Box generic so collection callbacks receive T.
const MenuSurface = /* @__PURE__ */ styled(Box<typeof Surface>, {
  base: {
    backgroundColor: { base: "colorBackgroundWeaker" },
    borderRadius: { base: "borderRadius30" },
    boxShadow: { base: "shadowElevation10" },
    maxHeight: { base: "size50" },
    maxWidth: { base: "size30" },
    minWidth: { base: "size20" },
    outline: { base: "none" },
    overflowY: { base: "auto" },
    paddingY: { base: "space30" },
  },
}) as <T extends object>(props: BoxProps<typeof Surface<T>>) => JSX.Element;

export function Menu<T extends object>({ className, ...props }: MenuProps<T>): JSX.Element {
  return (
    <InMenuSection value={false}>
      <MenuSurface<T> {...props} as={Surface<T>} menuClassName={className} />
    </InMenuSection>
  );
}
