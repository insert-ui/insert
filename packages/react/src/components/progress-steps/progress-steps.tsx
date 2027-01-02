"use client";

import { type JSX, useMemo } from "react";
import { mergeRefs } from "react-aria/mergeRefs";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type Orientation = "horizontal" | "vertical";

export type ProgressStepsProps = Omit<BoxProps, "as" | "role"> & {
  element?: string;
  orientation?: Orientation;
};

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    "& > [aria-hidden]:not([hidden])": { display: "contents" },
    "& > [role=listitem]": { maxWidth: "[100%]" },
    alignItems: { base: "flex-start" },
    display: { base: "flex" },
  },
  variants: {
    orientation: {
      horizontal: {
        "& > [data-row-end]::after": { visibility: "hidden" },
        "& > [role=listitem]:not([hidden], [aria-hidden]):has(~ [role=listitem]:not([hidden], [aria-hidden]))":
          {
            _after: {
              borderBottomColor: "colorBorderWeaker",
              borderBottomStyle: "solid",
              borderBottomWidth: "borderWidth20",
              borderRadius: "borderRadius20",
              content: '""',
              flexGrow: 1,
              height: "sizeBase0",
              marginBottom: "[calc(0.625rem - token(borderWidths.borderWidth20))]",
              marginTop: "[0.625rem]",
              minWidth: "sizeBase40",
            },
            alignItems: "inherit",
            columnGap: "space30",
            display: "flex",
            flexGrow: 1,
          },
        flexWrap: { base: "wrap" },
        gap: { base: "space30" },
      },
      vertical: {
        "& > [role=listitem]:not([hidden], [aria-hidden]):has(~ [role=listitem]:not([hidden], [aria-hidden])) > * > :first-child::after":
          {
            borderInlineStartColor: "colorBorderWeaker",
            borderInlineStartStyle: "solid",
            borderInlineStartWidth: "borderWidth20",
            content: '""',
            flexGrow: 1,
            marginY: "space30",
            minHeight: "sizeBase80",
          },
        flexDirection: { base: "column" },
      },
    },
  },
});

const List = /* @__PURE__ */ styled(Box<"div">, styles);

function observeSteps(list: HTMLDivElement | null) {
  if (!list) {
    return;
  }

  const root = list;

  function update() {
    const visible = Array.from(root.querySelectorAll(":scope > [role=listitem]")).filter((item) => {
      const step = item.firstElementChild;
      const collapsed = !!step && getComputedStyle(step).display === "none";

      if (collapsed !== (item.ariaHidden === "true")) {
        item.ariaHidden = collapsed ? "true" : null;
      }

      return !collapsed && !item.hasAttribute("hidden");
    });

    const bounds = visible.map((item) => item.getBoundingClientRect());

    for (const [index, item] of visible.entries()) {
      const current = bounds[index]!;
      const next = bounds[index + 1];
      const sameRow = next && current.top < next.bottom && next.top < current.bottom;

      item.toggleAttribute("data-row-end", !sameRow);
    }
  }

  const Observer = root.ownerDocument.defaultView?.ResizeObserver;
  const sizes = Observer ? new Observer(update) : undefined;

  function observeItems() {
    sizes?.disconnect();
    sizes?.observe(root);

    for (const item of root.children) {
      sizes?.observe(item);

      if (item.firstElementChild) {
        sizes?.observe(item.firstElementChild);
      }
    }

    update();
  }

  const children = new MutationObserver(observeItems);

  children.observe(list, { childList: true, subtree: true });
  observeItems();

  return () => {
    children.disconnect();
    sizes?.disconnect();
  };
}

export function ProgressSteps({
  element = "PROGRESS_STEPS",
  orientation = "horizontal",
  ref,
  ...props
}: ProgressStepsProps): JSX.Element {
  const listRef = useMemo(() => mergeRefs(observeSteps, ref), [ref]);

  return (
    <List
      {...props}
      data-paste-element={element}
      orientation={orientation}
      ref={listRef}
      role="list"
    />
  );
}
