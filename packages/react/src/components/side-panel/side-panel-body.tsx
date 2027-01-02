import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type SidePanelBodyProps = Omit<BoxProps, "as"> & { element?: string };

const Part = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    _hover: {
      scrollbarColor:
        "token(backgroundColors.colorBackgroundStrongElevation) token(backgroundColors.colorBackgroundBody)",
    },
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    display: "flex",
    flex: "1 1 auto",
    minHeight: "size0",
    overflowY: "auto",
    paddingX: "space70",
    scrollbarColor:
      "token(backgroundColors.colorBackgroundElevation) token(backgroundColors.colorBackgroundBody)",
    scrollbarWidth: "thin",
  },
});

export function SidePanelBody({
  element = "SIDE_PANEL_BODY",
  ...props
}: SidePanelBodyProps): JSX.Element {
  return <Part {...props} data-paste-element={element} />;
}
