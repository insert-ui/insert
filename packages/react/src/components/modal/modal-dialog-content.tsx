"use client";

import { type JSX, type ReactNode, type RefObject } from "react";
import { useFocusManager } from "react-aria/FocusScope";
import { Dialog } from "react-aria-components/Dialog";
import { Modal as AriaModal } from "react-aria-components/Modal";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

type Name = { "aria-label": string } | { "aria-labelledby": string } | { ariaLabelledby: string };

export type ModalDialogContentProps = Omit<
  BoxProps<typeof Dialog>,
  "as" | "size" | "children" | "render"
> &
  Name & {
    ariaLabelledby?: string;
    children: ReactNode;
    initialFocusRef?: RefObject<HTMLElement | null>;
    size?: "default" | "wide";
  };

const styles = /* @__PURE__ */ cva({
  base: {
    "@media (prefers-reduced-motion: no-preference)": {
      "[data-entering] > * > &": { animation: "insertModalScale 180ms ease-out" },
      "[data-exiting] > * > &": { animation: "insertModalScale 140ms ease-in reverse" },
    },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    backgroundColor: "colorBackgroundBody",
    borderRadius: "borderRadius30",
    boxShadow: "shadowElevationTop20",
    display: "flex",
    flexDirection: "column",
    maxHeight: "[90%]",
    minHeight: "[min(170px, 90%)]",
    width: "[100%]",
  },
  variants: {
    size: {
      alert: { maxWidth: "size40" },
      default: { maxWidth: "size60" },
      wide: { "@media (width >= 51rem)": { maxWidth: "size80" }, maxWidth: "size60" },
    },
  },
});

export const Content = /* @__PURE__ */ styled(Box<typeof Dialog>, styles);

export function ModalDialogContent({
  ariaLabelledby,
  initialFocusRef,
  size = "default",
  ...props
}: ModalDialogContentProps): JSX.Element {
  const manager = useFocusManager();

  function focusOnOpen(element: HTMLElement) {
    if (initialFocusRef?.current && element.contains(initialFocusRef.current)) {
      initialFocusRef.current.focus();
    } else {
      manager?.focusFirst({ tabbable: true });
    }
  }

  return (
    <Box as={AriaModal} display="contents" onEnter={focusOnOpen}>
      <Content aria-labelledby={ariaLabelledby} {...props} as={Dialog} size={size} />
    </Box>
  );
}
