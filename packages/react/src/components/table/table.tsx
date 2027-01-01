import type { JSX, ReactNode } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type TableProps = Omit<BoxProps<"table">, "as"> & {
  children: NonNullable<ReactNode>;
  isActionable?: boolean;
  noWrap?: boolean;
  scrollHorizontally?: boolean;
  striped?: boolean;
  variant?: "default" | "borderless";
};

const tableStyles = /* @__PURE__ */ cva({
  base: {
    borderCollapse: { base: "separate" },
    borderColor: { base: "colorBorderWeaker" },
    borderSpacing: { base: "0" },
    borderStyle: { base: "solid" },
    tableLayout: { base: "auto" },
    width: { base: "[100%]" },
  },
  variants: {
    variant: {
      borderless: { borderWidth: { base: "borderWidth0" } },
      default: { borderWidth: { base: "borderWidth10" } },
    },
  },
});

const Root = /* @__PURE__ */ styled(Box<"table">, tableStyles);

export function Table({
  id,
  isActionable,
  noWrap,
  scrollHorizontally,
  striped,
  variant = "default",
  ...props
}: TableProps): JSX.Element {
  return (
    <Box
      boxShadow={isActionable ? "shadowFocus" : undefined}
      id={id}
      overflowX={scrollHorizontally ? "auto" : undefined}
      tabIndex={scrollHorizontally ? 0 : undefined}
      whiteSpace={noWrap ? "nowrap" : undefined}
    >
      <Root {...props} as="table" data-striped={striped || undefined} variant={variant} />
    </Box>
  );
}
