"use client";

import { type JSX, type ReactNode, useMemo } from "react";
import { mergeRefs } from "react-aria/mergeRefs";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { useDisclosureContext } from "./disclosure.tsx";

export type DisclosureContentProps = Omit<BoxProps, "as" | "children" | "hidden" | "id"> & {
  children: NonNullable<ReactNode>;
  element?: string;
  hidden?: BoxProps["hidden"] | "until-found";
};

const styles = /* @__PURE__ */ cva({
  base: { backgroundColor: { base: "colorBackgroundBody" }, padding: { base: "space50" } },
  variants: {
    contained: {
      true: {
        borderBottomLeftRadius: { base: "borderRadius20" },
        borderBottomRightRadius: { base: "borderRadius20" },
        borderStyle: { base: "solid" },
        borderTopWidth: { base: "borderWidth0" },
        borderWidth: { base: "borderWidth10" },
        transition: { base: "border-color 100ms ease-out" },
      },
    },
  },
});

const Panel = /* @__PURE__ */ styled(Box<"div">, styles);

export function DisclosureContent({
  element = "DISCLOSURE_CONTENT",
  hidden,
  inert,
  ref,
  style,
  ...props
}: DisclosureContentProps): JSX.Element {
  const { contained, hovered, state, trigger } = useDisclosureContext();
  const { animated, animating, stopAnimation, visible } = state;

  const collapsed = !visible && !animating;
  const searchable = String(hidden).toLowerCase() === "until-found";
  const hide = collapsed || (Boolean(hidden) && !searchable);

  const panel = useMemo(
    () =>
      mergeRefs(ref, (node: HTMLDivElement | null) => {
        if (!node) {
          return;
        }

        // React renders hidden as a boolean and drops the until-found value.
        if (hidden) {
          node.setAttribute("hidden", hide ? "" : String(hidden));
        }

        if (!visible && node.contains(node.ownerDocument.activeElement)) {
          trigger.current?.focus();
        }

        if (!animating) {
          return;
        }

        const animation = node.animate(
          { opacity: visible ? [0, 1] : [1, 0] },
          animated === true ? 100 : Number(animated),
        );

        animation.onfinish = stopAnimation;

        return () => animation.cancel();
      }),
    [animated, animating, visible, trigger, stopAnimation, ref, hidden, hide],
  );

  return (
    <Panel
      borderColor={hovered ? "colorBorderWeak" : "colorBorderWeaker"}
      {...props}
      contained={contained}
      data-paste-element={element}
      hidden={collapsed || Boolean(hidden)}
      id={state.baseId}
      inert={!visible || inert}
      ref={panel}
      style={hide ? { ...style, display: "none" } : style}
    />
  );
}
