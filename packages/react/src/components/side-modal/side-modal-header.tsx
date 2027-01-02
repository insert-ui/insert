"use client";

import IconX from "@tabler/icons-react/icons/IconX";
import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";
import { useSideModalContext } from "./side-modal-container.tsx";

export type SideModalHeaderProps = Omit<BoxProps, "as"> & {
  element?: string;
  i18nDismissLabel: string;
};

const Header = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "flex-start",
    columnGap: "space70",
    display: "flex",
    paddingTop: "space90",
    paddingX: "space90",
  },
});

export function SideModalHeader({
  children,
  element = "SIDE_MODAL_HEADER",
  i18nDismissLabel,
  ...props
}: SideModalHeaderProps): JSX.Element {
  const { state } = useSideModalContext();

  return (
    <Header {...props} data-paste-element={element}>
      <Box display="flex" flexGrow={1}>
        {children}
      </Box>
      <Button
        data-paste-element={element + "_CLOSE_BUTTON"}
        onPress={state.close}
        size="reset"
        variant="secondary_icon"
      >
        <Icon
          data-paste-element={element + "_CLOSE_ICON"}
          decorative
          icon={IconX}
          size="sizeIcon50"
        />
        <ScreenReaderOnly>{i18nDismissLabel}</ScreenReaderOnly>
      </Button>
    </Header>
  );
}
