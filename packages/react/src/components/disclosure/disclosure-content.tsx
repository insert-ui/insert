"use client";

import { type JSX, type ReactNode, useCallback, useImperativeHandle, useRef } from "react";
import { startAnimation } from "./use-disclosure-state.ts";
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
    framed: {
      true: { backgroundColor: { base: "colorBackgroundBody" }, padding: { base: "space50" } },
    },
  },
});

const Panel = /* @__PURE__ */ styled(Box<"div">, styles);

export function DisclosureContent(props: DisclosureContentProps): JSX.Element {
  return <DisclosurePanel {...props} framed />;
}

export function DisclosurePanel({
  element = "DISCLOSURE_CONTENT",
  framed,
  hidden,
  inert,
  ref,
  style,
  ...props
}: DisclosureContentProps & { framed: boolean }): JSX.Element {
  const { contained, hovered, state, trigger } = useDisclosureContext();
  const { animated, animating, stopAnimation, visible } = state;

  const collapsed = !visible && !animating;
  const searchable = String(hidden).toLowerCase() === "until-found";
  const hide = collapsed || (Boolean(hidden) && !searchable);

  const nodeRef = useRef<HTMLDivElement | null>(null);

  const previous = useRef<{ hidden?: DisclosureContentProps["hidden"]; visible: boolean }>({
    visible,
  });

  const start = state[startAnimation];

  const panel = useCallback(
    (node: HTMLDivElement | null) => {
      nodeRef.current = node;

      if (!node) {
        return;
      }

      const changed = previous.current.visible !== visible;
      const canAnimate = animated && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const startFade = changed && canAnimate && !animating ? start : undefined;
      const resetHidden = previous.current.hidden !== hidden || (visible && changed);
      previous.current = { hidden, visible };

      // React renders hidden as a boolean and drops the until-found value.
      if (hidden && (resetHidden || (collapsed && !startFade))) {
        node.setAttribute("hidden", visible && searchable ? String(hidden) : "");
      }

      if (!visible && node.contains(node.ownerDocument.activeElement)) {
        trigger.current?.focus();
      }

      if (!canAnimate) {
        if (animating) {
          stopAnimation();
        }

        return;
      }

      if (!animating) {
        startFade?.(true);

        return;
      }

      const animation = node.animate(
        { opacity: visible ? [0, 1] : [1, 0] },
        animated === true ? 100 : Number(animated),
      );

      animation.onfinish = stopAnimation;

      return () => animation.cancel();
    },
    [animated, animating, visible, trigger, stopAnimation, start, hidden, searchable, collapsed],
  );

  useImperativeHandle<HTMLDivElement | null, HTMLDivElement | null>(ref, () => nodeRef.current, []);

  return (
    <Panel
      borderColor={hovered ? "colorBorderWeak" : "colorBorderWeaker"}
      {...props}
      contained={contained}
      data-paste-element={element}
      framed={framed}
      hidden={collapsed || Boolean(hidden)}
      id={state.baseId}
      inert={!visible || inert}
      ref={panel}
      style={hide ? { ...style, display: "none" } : style}
    />
  );
}
