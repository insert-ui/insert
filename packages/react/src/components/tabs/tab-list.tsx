"use client";

import IconChevronLeft from "@tabler/icons-react/icons/IconChevronLeft";
import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import { useContext, useCallback, useRef, useState, type JSX } from "react";
import {
  TabList as AriaTabList,
  type TabListProps as AriaTabListProps,
  TabListStateContext,
} from "react-aria-components/Tabs";
import { mergeProps } from "react-aria/mergeProps";
import { Box } from "../box/index.ts";
import { Icon } from "../icon/index.ts";
import { Part, TabAppearance, translateProps, type PartProps, type Variant } from "./tabs.tsx";

export type TabListProps<T = object> = PartProps<AriaTabListProps<T>> & { variant?: Variant } & (
    | { "aria-label": string }
    | { "aria-labelledby": string }
  );

const nearest = { block: "nearest", container: "nearest", inline: "nearest" } as const;

function clippedTab(list: HTMLElement, side: "left" | "right") {
  const bounds = list.getBoundingClientRect();
  const tabs = [...list.querySelectorAll<HTMLElement>('[role="tab"]')];

  if ((getComputedStyle(list).direction === "rtl") === (side === "right")) {
    tabs.reverse();
  }

  return tabs.find((tab) => {
    const { left, right } = tab.getBoundingClientRect();

    return side === "left"
      ? left < bounds.left - 1 && right <= bounds.right + 1
      : right > bounds.right + 1 && left >= bounds.left - 1;
  });
}

export function TabList<T>({
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  children,
  className,
  dependencies,
  element,
  items,
  ref,
  render,
  style,
  translate,
  variant,
  ...props
}: TabListProps<T>): JSX.Element {
  const tabs = useContext(TabAppearance);
  const { orientation = "horizontal" } = tabs;
  const state = useContext(TabListStateContext);
  const selectedKey = state?.selectedKey;
  const collection = state?.collection;
  const vertical = orientation === "vertical";
  const inverse = (variant ?? tabs.variant)?.startsWith("inverse");
  const list = useRef<HTMLElement>(null);
  const [scrolling, setScrolling] = useState(false);
  const [overflow, setOverflow] = useState({ left: false, right: false });

  const observe = useCallback(
    (frame: HTMLDivElement | null) => {
      const node = frame?.querySelector<HTMLElement>('[role="tablist"]');

      if (!node || !frame || !collection) {
        return;
      }

      list.current = node;

      const measure = () => {
        const distance = Math.abs(node.scrollLeft);
        const clipped = node.scrollWidth > frame.clientWidth + 1;
        const start = clipped && distance > 1;
        const end = clipped && distance < node.scrollWidth - node.clientWidth - 1;

        const [left, right] =
          getComputedStyle(node).direction === "rtl" ? [end, start] : [start, end];

        setOverflow((previous) =>
          previous.left === left && previous.right === right ? previous : { left, right },
        );
      };

      let revealedOffset: number | undefined;

      const observer = new ResizeObserver(() => {
        const browsing = revealedOffset !== undefined && node.scrollLeft !== revealedOffset;

        const active =
          node.querySelector<HTMLElement>('[role="tab"]:focus') ??
          (!browsing && selectedKey != null
            ? node.querySelector<HTMLElement>('[aria-selected="true"]')
            : null);

        if (active) {
          active.scrollIntoView(nearest);
          revealedOffset = node.scrollLeft;
        }

        measure();
      });

      observer.observe(frame);
      observer.observe(node);

      for (const child of node.children) {
        observer.observe(child);
      }

      node.addEventListener("scroll", measure);

      return () => {
        observer.disconnect();
        node.removeEventListener("scroll", measure);
      };
    },
    [selectedKey, collection],
  );

  function scroll(side: "left" | "right") {
    const node = list.current;

    if (!node) {
      return;
    }

    const target = clippedTab(node, side);

    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth";

    if (target) {
      target.scrollIntoView({ ...nearest, behavior, inline: "center" });
    } else {
      node.scrollBy({ behavior, left: side === "left" ? -node.clientWidth : node.clientWidth });
    }
  }

  function control(side: "left" | "right") {
    if (!overflow.left && !overflow.right) {
      return null;
    }

    const shadow =
      side === "left"
        ? inverse
          ? "shadowLeftInverse"
          : "shadowLeft"
        : inverse
          ? "shadowRightInverse"
          : "shadowRight";

    return (
      <Box
        _hover={{ color: inverse ? "colorTextInverse" : "colorTextPrimaryStrongest" }}
        alignItems="center"
        aria-hidden
        as="button"
        background="none"
        border="none"
        boxShadow={scrolling ? shadow : undefined}
        color={inverse ? "colorTextIconInverse" : "colorTextIcon"}
        cursor="pointer"
        display="flex"
        flexShrink={0}
        justifyContent="center"
        onClick={() => scroll(side)}
        onMouseDown={(event) => event.preventDefault()}
        padding="space20"
        tabIndex={-1}
        transition="box-shadow 500ms ease-out"
        type="button"
        visibility={overflow[side] ? "visible" : "hidden"}
        width="sizeBase70"
      >
        <Icon decorative icon={side === "left" ? IconChevronLeft : IconChevronRight} />
      </Box>
    );
  }

  const row = (
    <AriaTabList
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      className={className}
      dependencies={dependencies}
      items={items}
      ref={ref}
      render={(dom, values) => (
        <Box<typeof Part>
          as={Part}
          borderInlineEndColor={inverse ? "colorBorderInverseWeaker" : "colorBorderWeak"}
          borderInlineEndStyle={vertical ? "solid" : undefined}
          borderInlineEndWidth={vertical ? "borderWidth10" : undefined}
          boxShadow={
            vertical
              ? undefined
              : inverse
                ? "shadowBorderBottomInverseWeakerInset"
                : "shadowBorderBottomWeakInset"
          }
          columnGap="space20"
          data-element={element ?? orientation.toUpperCase() + "_TAB_LIST"}
          display={vertical ? "block" : "flex"}
          {...translateProps(translate)}
          renderElement={render && ((attributes) => render(attributes, values))}
          {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none!" } }}
          flexBasis={vertical ? ["40%", "auto"] : undefined}
          flexGrow={vertical ? undefined : 1}
          marginInlineEnd={vertical ? ["space20", "space110"] : undefined}
          maxWidth={vertical ? "size40" : undefined}
          minWidth={vertical ? ["size0", "size20"] : "size0"}
          overflowWrap={vertical ? "anywhere" : undefined}
          overflowX={vertical ? undefined : "auto"}
          overflowY={vertical ? undefined : "hidden"}
          scrollbarWidth="none"
          scrollPaddingInline="token(spacings.space20)"
          {...mergeProps(dom, props, {
            onScroll: () => setScrolling(true),
            onScrollEnd: () => setScrolling(false),
          })}
        />
      )}
      style={style}
    >
      {children}
    </AriaTabList>
  );

  return vertical ? (
    row
  ) : (
    <Box
      display="flex"
      {...{
        '&:has(> [role="tablist"][hidden]:not([hidden="until-found" i]))': { display: "none" },
      }}
      ref={observe}
      {...{ "&:dir(rtl)": { flexDirection: "row-reverse" } }}
    >
      {control("left")}
      {row}
      {control("right")}
    </Box>
  );
}
