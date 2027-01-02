"use client";

import { type JSX, useCallback, useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { usePreventScroll } from "react-aria/usePreventScroll";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { useSidePanel } from "./side-panel-context.ts";

export type SidePanelProps = Omit<BoxProps, "as" | "id" | "role" | "aria-label"> & {
  element?: string;
  label: string;
};

const Rail = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    "@container (width < 40rem)": { height: "size0", padding: "space0", width: "size0" },
    "@media (prefers-reduced-motion: no-preference)": {
      "@starting-style": { opacity: 0, transform: "translateX(100%)" },
      transition: "transform 220ms ease-out, opacity 220ms ease-out",
    },
    alignSelf: "flex-start",
    backgroundColor: "colorBackgroundWeaker",
    flexShrink: 0,
    height: "[max(min(100dvh, token(sizings.size40)), calc(100dvh - var(--panel-offset, 0px)))]",
    order: 1,
    padding: "space40",
    position: "sticky",
    top: "0",
    width: "size40",
    zIndex: "zIndex30",
  },
});

const Dialog = /* @__PURE__ */ styled(Box<"dialog">, {
  base: {
    "&::backdrop": { backgroundColor: "colorBackgroundOverlay" },
    "&:modal": {
      "@media (prefers-reduced-motion: no-preference)": {
        "@starting-style": { opacity: 0, transform: "translateY(100%)" },
        transition: "transform 220ms ease-out, opacity 220ms ease-out",
      },
      height: "[min(100dvh, var(--panel-height, 100dvh))]",
      paddingTop: "space100",
      position: "fixed",
      top: "var(--panel-top, 0px)",
      width: "[100%]",
    },
    background: "transparent",
    border: "none",
    color: "colorText",
    height: "[100%]",
    inset: "0",
    margin: "space0",
    maxHeight: "none",
    maxWidth: "none",
    overflow: "visible",
    padding: "space0",
    position: "relative",
    width: "[100%]",
  },
});

const Surface = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    "@container (width < 40rem)": {
      borderBottomLeftRadius: "borderRadius0",
      borderBottomRightRadius: "borderRadius0",
      borderTopLeftRadius: "borderRadius60",
      borderTopRightRadius: "borderRadius60",
    },
    backgroundColor: "colorBackgroundBody",
    borderRadius: "borderRadius70",
    boxShadow: "shadowElevation05",
    display: "flex",
    flexDirection: "column",
    height: "[100%]",
    overflowWrap: "anywhere",
    paddingBottom: "space70",
  },
});

function OpenPanel({
  "aria-describedby": describedBy,
  "aria-labelledby": labelledBy,
  element = "SIDE_PANEL",
  label,
  ...props
}: SidePanelProps): JSX.Element {
  const { setIsOpen, sidePanelId } = useSidePanel();
  const dialog = useRef<HTMLDialogElement>(null);
  const [modal, setModal] = useState(false);
  usePreventScroll({ isDisabled: !modal });

  const attach = useCallback((node: HTMLDialogElement | null) => {
    if (!node?.parentElement) {
      return;
    }

    dialog.current = node;
    const rail = node.parentElement;
    // Both triggers focus themselves before opening because Safari can skip pointer focus.
    const opener = document.querySelector<HTMLElement>(":focus");
    const viewport = window.visualViewport;
    const close = node.querySelector<HTMLElement>("[data-insert-panel-close]");

    const updateOffset = () => {
      rail.style.setProperty(
        "--panel-offset",
        Math.max(0, rail.getBoundingClientRect().top) + "px",
      );
    };

    const onScroll = (event: Event) => {
      if (!node.matches(":modal") && !event.composedPath().includes(node)) {
        updateOffset();
      }
    };

    const measure = () => {
      const narrow = rail.getClientRects().length > 0 && rail.offsetWidth === 0;
      const focused = node.querySelector<HTMLElement>(":focus");

      if (!node.open || narrow !== node.matches(":modal")) {
        node.close();

        if (narrow) {
          node.showModal();
        } else {
          node.show();
        }

        setModal(narrow);
        (focused ?? close ?? node).focus({ preventScroll: true });
      }

      if (narrow && viewport) {
        node.style.setProperty("--panel-top", viewport.offsetTop + "px");
        node.style.setProperty("--panel-height", viewport.height + "px");
      } else {
        updateOffset();
      }
    };

    measure();

    if (!node.matches(":modal")) {
      (close ?? node).focus({ preventScroll: true });
    }

    const observer = new ResizeObserver(measure);
    observer.observe(rail);

    // The narrow rail stays zero-sized when its container becomes visible.
    if (rail.parentElement) {
      observer.observe(rail.parentElement);
    }

    document.addEventListener("scroll", onScroll, true);
    viewport?.addEventListener("resize", measure);
    viewport?.addEventListener("scroll", measure);

    return () => {
      observer.disconnect();
      document.removeEventListener("scroll", onScroll, true);
      viewport?.removeEventListener("resize", measure);
      viewport?.removeEventListener("scroll", measure);
      const restore = node.contains(document.activeElement);
      node.close();
      dialog.current = null;

      if (restore) {
        opener?.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <Rail data-paste-element={"ANIMATED_" + element + "_WRAPPER"}>
      <Dialog
        aria-describedby={describedBy}
        aria-label={label}
        aria-labelledby={labelledBy}
        as="dialog"
        id={sidePanelId}
        onCancel={(event) => {
          event.preventDefault();
          setIsOpen(false);
        }}
        open
        ref={attach}
      >
        <UNSAFE_PortalProvider getContainer={() => dialog.current}>
          <Surface {...props} data-paste-element={element} />
        </UNSAFE_PortalProvider>
      </Dialog>
    </Rail>
  );
}

export function SidePanel(props: SidePanelProps): JSX.Element | null {
  const { isOpen } = useSidePanel();

  return isOpen && !props.hidden ? <OpenPanel {...props} /> : null;
}
