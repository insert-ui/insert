import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type SidePanelPushContentWrapperProps = Omit<BoxProps, "as"> & { element?: string };

const Part = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    flex: "1 1 0%",
    minWidth: "size0",
    position: "relative",
  },
});

export function SidePanelPushContentWrapper({
  element = "SIDE_PANEL_PUSH_CONTENT_WRAPPER",
  ...props
}: SidePanelPushContentWrapperProps): JSX.Element {
  return <Part {...props} data-paste-element={element} />;
}
