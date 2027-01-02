"use client";

import { Children, isValidElement, type JSX, type ReactNode, useId } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { SidePanelContext, type SidePanelStateReturn } from "./side-panel-context.ts";
import { SidePanel, type SidePanelProps } from "./side-panel.tsx";

export type SidePanelContainerProps = Omit<BoxProps, "as"> &
  SidePanelStateReturn & {
    children: ReactNode;
    element?: string;
    i18nCloseSidePanelTitle: string;
    sidePanelId?: string;
  };

const Container = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    containerType: "inline-size",
    display: "flex",
    position: "relative",
  },
});

export function SidePanelContainer({
  element = "SIDE_PANEL_CONTAINER",
  i18nCloseSidePanelTitle,
  isOpen,
  setIsOpen,
  sidePanelId,
  ...props
}: SidePanelContainerProps): JSX.Element {
  const id = useId();

  const hidden = Children.toArray(props.children).some(
    (child) =>
      isValidElement<SidePanelProps>(child) && child.type === SidePanel && child.props.hidden,
  );

  return (
    <SidePanelContext
      value={{
        i18nCloseSidePanelTitle,
        isOpen: isOpen && !hidden,
        setIsOpen,
        sidePanelId: sidePanelId ?? id,
      }}
    >
      <Container {...props} data-paste-element={element} />
    </SidePanelContext>
  );
}
