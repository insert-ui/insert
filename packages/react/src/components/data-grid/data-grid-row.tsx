import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Tr, type TrProps } from "../table/index.ts";

export type DataGridRowProps = TrProps & { element?: string; selected?: boolean };

const Row = /* @__PURE__ */ styled(Tr, {
  base: { '&[aria-selected="true"] > :is(td, th)': { borderColor: "colorBorderPrimaryWeaker" } },
});

export function DataGridRow({
  element = "DATA_GRID_ROW",
  selected,
  ...props
}: DataGridRowProps): JSX.Element {
  return (
    <Row
      aria-selected={selected}
      backgroundColor={selected ? "colorBackgroundPrimaryWeakest" : undefined}
      {...props}
      data-paste-element={element}
      role="row"
    />
  );
}
