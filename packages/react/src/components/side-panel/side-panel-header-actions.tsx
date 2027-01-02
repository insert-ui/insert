import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type SidePanelHeaderActionsProps = Omit<BoxProps, "as"> & { element?: string };

const Part = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    columnGap: "space20",
    display: "flex",
    flexGrow: 1,
    justifyContent: "flex-end",
  },
});

export function SidePanelHeaderActions({
  element = "SIDE_PANEL_HEADER_ACTIONS",
  ...props
}: SidePanelHeaderActionsProps): JSX.Element {
  return <Part {...props} data-paste-element={element} />;
}
