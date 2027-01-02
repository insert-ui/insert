"use client";

import IconChevronLeft from "@tabler/icons-react/icons/IconChevronLeft";
import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import { useCallback, useRef, useState, type JSX } from "react";
import { Box } from "../box/index.ts";
import { Icon } from "../icon/index.ts";

function reveal(row: HTMLElement, link: Element) {
  const bounds = row.getBoundingClientRect();
  const { left, right } = link.getBoundingClientRect();
  const padding = Number.parseFloat(getComputedStyle(row).scrollPaddingInlineStart);

  if (left < bounds.left) {
    row.scrollLeft += left - bounds.left - padding;
  } else if (right > bounds.right) {
    row.scrollLeft += right - bounds.right + padding;
  }
}

interface ScrollRowProps {
  children: JSX.Element;
  element: string;
  inverse: boolean;
}

export function ScrollRow({ children, element, inverse }: ScrollRowProps): JSX.Element {
  const viewport = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState({ left: false, right: false });
  const [scrolling, setScrolling] = useState(false);

  const observe = useCallback((frame: HTMLDivElement | null) => {
    const row = viewport.current;
    const list = row?.firstElementChild;

    if (!frame || !row || !list) {
      return;
    }

    let revealedOffset = Math.abs(row.scrollLeft);
    let current: Element | null = null;

    const measure = () => {
      const offset = Math.abs(row.scrollLeft);
      const clipped = row.scrollWidth > frame.clientWidth + 1;
      const start = clipped && offset > 1;
      const end = clipped && offset < row.scrollWidth - row.clientWidth - 1;
      const [left, right] = getComputedStyle(row).direction === "rtl" ? [end, start] : [start, end];
      setOverflow((previous) =>
        previous.left === left && previous.right === right ? previous : { left, right },
      );
    };

    const update = () => {
      const active = row.querySelector('a[aria-current="page"]:not([hidden])');

      const maxOffset = row.scrollWidth - row.clientWidth;
      const expectedOffset = Math.min(revealedOffset, maxOffset);
      const browsing = Math.abs(Math.abs(row.scrollLeft) - expectedOffset) > 1;

      const target =
        row.querySelector("a:focus") ?? (active !== current || !browsing ? active : null);

      if (target) {
        reveal(row, target);
        revealedOffset = Math.abs(row.scrollLeft);
      }

      current = active;
      measure();
    };

    const resize = new ResizeObserver(update);
    resize.observe(frame);
    resize.observe(row);
    resize.observe(list);
    const mutation = new MutationObserver(update);
    mutation.observe(list, {
      attributeFilter: ["aria-current", "hidden"],
      childList: true,
      subtree: true,
    });
    row.addEventListener("scroll", measure);

    return () => {
      resize.disconnect();
      mutation.disconnect();
      row.removeEventListener("scroll", measure);
    };
  }, []);

  function scroll(side: "left" | "right") {
    const row = viewport.current;

    if (!row) {
      return;
    }

    const bounds = row.getBoundingClientRect();
    const links = [...row.querySelectorAll("a:not([hidden])")];

    if ((getComputedStyle(row).direction === "rtl") === (side === "right")) {
      links.reverse();
    }

    const target = links.find((link) => {
      const rect = link.getBoundingClientRect();

      return side === "left" ? rect.left < bounds.left - 1 : rect.right > bounds.right + 1;
    });

    if (!target) {
      return;
    }

    const rect = target.getBoundingClientRect();
    const distance = rect.left - bounds.left + (rect.width - bounds.width) / 2;
    row.scrollBy({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      left: rect.width > bounds.width ? (side === "left" ? -bounds.width : bounds.width) : distance,
    });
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
        data-element={`${element}_OVERFLOW_BUTTON_${side.toUpperCase()}`}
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

  return (
    <Box display="flex" ref={observe} {...{ "&:dir(rtl)": { flexDirection: "row-reverse" } }}>
      {control("left")}
      <Box
        data-element={`${element}_SCROLL_WRAPPER`}
        display="flex"
        flexGrow={1}
        minWidth="size0"
        onFocus={(event) => reveal(event.currentTarget, event.target)}
        onScroll={() => setScrolling(true)}
        onScrollEnd={() => setScrolling(false)}
        overflowX="auto"
        overflowY="hidden"
        ref={viewport}
        scrollbarWidth="none"
        scrollPaddingInline="token(spacings.space20)"
      >
        {children}
      </Box>
      {control("right")}
    </Box>
  );
}
