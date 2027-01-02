"use client";

import IconX from "@tabler/icons-react/icons/IconX";
import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import { useSidePanel } from "./side-panel-context.ts";

export type SidePanelHeaderProps = Omit<BoxProps, "as"> & { element?: string };

const Header = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    alignItems: "flex-start",
    columnGap: "space30",
    display: "flex",
    justifyContent: "space-between",
    padding: "space70",
  },
});

export function SidePanelHeader({
  children,
  element = "SIDE_PANEL_HEADER",
  ...props
}: SidePanelHeaderProps): JSX.Element {
  const { i18nCloseSidePanelTitle, isOpen, setIsOpen, sidePanelId } = useSidePanel();

  return (
    <Header {...props} data-paste-element={element}>
      {children}
      <Button
        aria-controls={sidePanelId}
        aria-expanded={isOpen}
        aria-label={i18nCloseSidePanelTitle}
        data-insert-panel-close=""
        data-paste-element={element + "_CLOSE_BUTTON"}
        onPress={() => setIsOpen(false)}
        size="reset"
        variant="secondary_icon"
      >
        <Icon decorative icon={IconX} size="sizeIcon50" />
      </Button>
    </Header>
  );
}
