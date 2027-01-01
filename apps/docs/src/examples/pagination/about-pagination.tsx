import {
  Pagination,
  PaginationArrow,
  PaginationEllipsis,
  PaginationItems,
  PaginationNumber,
  PaginationNumbers,
} from "@insert-ui/react";

export default function AboutPaginationExample() {
  return (
    <Pagination label="Search results">
      <PaginationItems>
        <PaginationArrow label="Go to previous page" variant="back" />
        <PaginationNumbers>
          <PaginationNumber label="Go to page 1">1</PaginationNumber>
          <PaginationEllipsis label="Collapsed previous pages" />
          <PaginationNumber label="Go to page 4">4</PaginationNumber>
          <PaginationNumber isCurrent label="Go to page 5">
            5
          </PaginationNumber>
          <PaginationNumber label="Go to page 6">6</PaginationNumber>
          <PaginationEllipsis label="Collapsed next pages" />
          <PaginationNumber label="Go to page 9">9</PaginationNumber>
        </PaginationNumbers>
        <PaginationArrow label="Go to next page" variant="forward" />
      </PaginationItems>
    </Pagination>
  );
}
