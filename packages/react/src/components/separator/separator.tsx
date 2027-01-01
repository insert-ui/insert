import type { JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type SeparatorProps = Omit<
  BoxProps<"hr">,
  "as" | "children" | "aria-orientation" | "dangerouslySetInnerHTML"
> & {
  orientation: "horizontal" | "vertical";
};

const separatorStyles = /* @__PURE__ */ cva({
  base: {
    borderColor: { base: "colorBorderWeaker" },
    borderStyle: { base: "solid" },
    borderWidth: { base: "borderWidth0" },
    margin: { base: "space0" },
  },
  variants: {
    orientation: {
      horizontal: { borderBottomWidth: { base: "borderWidth10" } },
      vertical: { borderLeftWidth: { base: "borderWidth10" } },
    },
  },
});

const Rule = /* @__PURE__ */ styled(Box<"hr">, separatorStyles);

export function Separator({ orientation, ...props }: SeparatorProps): JSX.Element {
  return <Rule {...props} aria-orientation={orientation} as="hr" orientation={orientation} />;
}
