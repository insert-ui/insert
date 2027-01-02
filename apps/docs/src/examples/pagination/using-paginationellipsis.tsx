import {
  Pagination,
  PaginationArrow,
  PaginationEllipsis,
  PaginationItems,
  PaginationNumber,
  PaginationNumbers,
  Stack,
} from "@insert-ui/react";

export default function UsingPaginationellipsisExample() {
  return (
    <Stack gap="space50" orientation="vertical">
      <Pagination label="Earlier pages collapsed">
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
            <PaginationNumber label="Go to page 7">7</PaginationNumber>
            <PaginationNumber label="Go to page 8">8</PaginationNumber>
          </PaginationNumbers>
          <PaginationArrow label="Go to next page" variant="forward" />
        </PaginationItems>
      </Pagination>
      <Pagination label="Later pages collapsed">
        <PaginationItems>
          <PaginationArrow label="Go to previous page" variant="back" />
          <PaginationNumbers>
            <PaginationNumber label="Go to page 1">1</PaginationNumber>
            <PaginationNumber label="Go to page 2">2</PaginationNumber>
            <PaginationNumber label="Go to page 3">3</PaginationNumber>
            <PaginationNumber isCurrent label="Go to page 4">
              4
            </PaginationNumber>
            <PaginationNumber label="Go to page 5">5</PaginationNumber>
            <PaginationEllipsis label="Collapsed next pages" />
            <PaginationNumber label="Go to page 8">8</PaginationNumber>
          </PaginationNumbers>
          <PaginationArrow label="Go to next page" variant="forward" />
        </PaginationItems>
      </Pagination>
    </Stack>
  );
}
