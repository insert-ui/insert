import {
  Pagination,
  PaginationArrow,
  PaginationItems,
  PaginationLabel,
  Stack,
} from "@insert-ui/react";

export default function DefaultPaginationAsButtonExample() {
  return (
    <Stack gap="space50" orientation="vertical">
      <Pagination label="Archived events">
        <PaginationItems>
          <PaginationArrow label="Go to previous page" variant="back" />
          <PaginationLabel>Page 2</PaginationLabel>
          <PaginationArrow label="Go to next page" variant="forward" />
        </PaginationItems>
      </Pagination>
      <Pagination label="Recent events">
        <PaginationItems>
          <PaginationArrow label="Go to previous page" variant="back" />
          <PaginationArrow label="Go to next page" variant="forward" />
        </PaginationItems>
      </Pagination>
    </Stack>
  );
}
