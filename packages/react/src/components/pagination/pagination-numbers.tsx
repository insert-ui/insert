import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { PaginationList, type PaginationItemsProps } from "./pagination-items.tsx";
import { PaginationLabel } from "./pagination-label.tsx";

export type PaginationNumbersProps = PaginationItemsProps & { pageLabel?: string };

const PageLabel = /* @__PURE__ */ styled(PaginationLabel, {
  base: { justifyContent: "center", width: "[100%]" },
});

export function PaginationNumbers({
  element = "PAGINATION_NUMBERS",
  pageLabel,
  ...props
}: PaginationNumbersProps): JSX.Element {
  return (
    <>
      <PaginationList element={element} layout="numbers" {...props} />
      {pageLabel && (
        <PageLabel display={props.hidden === true ? "none" : props.display} hidden={props.hidden}>
          {pageLabel}
        </PageLabel>
      )}
    </>
  );
}
