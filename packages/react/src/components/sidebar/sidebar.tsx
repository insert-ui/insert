"use client";

import { type JSX, useId, useMemo } from "react";
import { mergeRefs } from "react-aria/mergeRefs";
import { styled } from "../../../styled-system/jsx/index.js";
import { Anchor } from "../anchor/index.ts";
import { Box, type BoxProps } from "../box/index.ts";
import { SidebarContext, type SidebarLayout } from "./sidebar-context.ts";

type HeaderLink =
  | { i18nTopbarSkipLinkText: string; topbarSkipLinkID: string }
  | { i18nTopbarSkipLinkText?: never; topbarSkipLinkID?: never };

export type SidebarProps = Omit<BoxProps<"aside">, "as"> &
  SidebarLayout &
  HeaderLink & {
    element?: string;
    i18nMainContentSkipLinkText: string;
    i18nNavigationSkipLinkText: string;
    mainContentSkipLinkID: string;
    sidebarNavigationSkipLinkID: string;
  };

const Rail = /* @__PURE__ */ styled(Box<"aside">, {
  base: {
    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    backgroundColor: "colorBackgroundInverse",
    bottom: "0",
    boxShadow: "shadowElevationRightInverse05",
    display: "flex",
    flexDirection: "column",
    left: "0",
    overflow: "hidden",
    position: "fixed",
    top: "0",
    transition: "width 180ms ease",
    width: { base: "[100%]", sm: "sizeSidebar" },
    zIndex: "zIndex50",
  },
  variants: {
    mode: {
      closed: { display: "none!" },
      compact: { display: { base: "none", sm: "flex" }, width: { sm: "sizeSidebarCompact" } },
      open: {},
    },
  },
});

const Links = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    _focusWithin: { transform: "none" },
    "&[hidden]": { display: "none!" },
    backgroundColor: "colorBackgroundBody",
    boxShadow: "shadowElevation10",
    display: "flex",
    flexWrap: "wrap",
    gap: "space40",
    left: "0",
    padding: "space40",
    position: "fixed",
    top: "0",
    transform: "translateY(-120%)",
    zIndex: "zIndex90",
  },
});

function returnFocus(rail: HTMLElement | null, active = rail?.ownerDocument.activeElement): void {
  if (!rail || !active || !rail.contains(active) || active.getClientRects().length) {
    return;
  }

  const control = rail.querySelector<HTMLElement>("[data-sidebar-toggle]");

  if (control?.getClientRects().length) {
    control.focus();

    return;
  }

  rail.ownerDocument
    .querySelector<HTMLElement>(
      '[aria-controls="' + CSS.escape(rail.id) + '"]:not([data-sidebar-toggle])',
    )
    ?.focus();
}

export function Sidebar({
  collapsed = false,
  element = "SIDEBAR",
  hidden,
  i18nMainContentSkipLinkText,
  i18nNavigationSkipLinkText,
  i18nTopbarSkipLinkText,
  id,
  mainContentSkipLinkID,
  onBlurCapture,
  ref,
  sidebarNavigationSkipLinkID,
  topbarSkipLinkID,
  variant = "default",
  ...props
}: SidebarProps): JSX.Element {
  const generated = useId();
  const sidebarId = id ?? generated;
  const mode = collapsed ? (variant === "compact" ? "compact" : "closed") : "open";

  const railRef = useMemo(
    () => mergeRefs(collapsed ? returnFocus : undefined, ref),
    [collapsed, ref],
  );

  return (
    <SidebarContext value={{ collapsed, sidebarId, sidebarNavigationSkipLinkID, variant }}>
      <Links data-paste-element={element + "_SKIPLINKS"} hidden={hidden}>
        <Anchor href={"#" + mainContentSkipLinkID}>{i18nMainContentSkipLinkText}</Anchor>
        {mode !== "closed" && (
          <Anchor
            display={collapsed ? { base: "none", sm: "inline" } : "inline"}
            href={"#" + sidebarNavigationSkipLinkID}
          >
            {i18nNavigationSkipLinkText}
          </Anchor>
        )}
        {topbarSkipLinkID && (
          <Anchor href={"#" + topbarSkipLinkID}>{i18nTopbarSkipLinkText}</Anchor>
        )}
      </Links>
      <Rail
        {...props}
        as="aside"
        data-paste-element={element}
        hidden={hidden}
        id={sidebarId}
        mode={mode}
        onBlurCapture={(event) => {
          onBlurCapture?.(event);

          if (mode === "compact" && !event.relatedTarget) {
            returnFocus(event.currentTarget, event.target);
          }
        }}
        ref={railRef}
      />
    </SidebarContext>
  );
}
