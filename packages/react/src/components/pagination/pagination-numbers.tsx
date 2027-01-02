import type { JSX } from "react";
import { PaginationList, type PaginationItemsProps } from "./pagination-items.tsx";
import { PaginationLabel } from "./pagination-label.tsx";

export type PaginationNumbersProps = PaginationItemsProps & { pageLabel?: string };

export function PaginationNumbers({
  element = "PAGINATION_NUMBERS",
  pageLabel,
  ...props
}: PaginationNumbersProps): JSX.Element {
  return (
    <>
      <PaginationList element={element} layout="numbers" {...props} />
      {pageLabel && (
        <PaginationLabel
          display={props.hidden === true ? "none" : props.display}
          hidden={props.hidden}
          justifyContent="center"
        >
          {pageLabel}
        </PaginationLabel>
      )}
    </>
  );
}
