import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type MeterFillProps = Omit<BoxProps, "as" | "children" | "dangerouslySetInnerHTML">;

const Paint = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    backgroundColor: { base: "colorBackgroundPrimaryStronger" },
    minHeight: "[100%]",
    minWidth: "[100%]",
  },
});

export function MeterFill(props: MeterFillProps): JSX.Element {
  return <Paint {...props} />;
}
