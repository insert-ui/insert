import {
  Pagination,
  PaginationArrow,
  PaginationItems,
  PaginationLabel,
  Stack,
} from "@insert-ui/react";

export default function DefaultPaginationAsAnchorExample() {
  return (
    <Stack gap="space50" orientation="vertical">
      <Pagination label="Archived messages">
        <PaginationItems>
          <PaginationArrow as="a" href="?page=1" label="Go to previous page" variant="back" />
          <PaginationLabel>Page 2</PaginationLabel>
          <PaginationArrow as="a" href="?page=3" label="Go to next page" variant="forward" />
        </PaginationItems>
      </Pagination>
      <Pagination label="Recent messages">
        <PaginationItems>
          <PaginationArrow as="a" href="?page=1" label="Go to previous page" variant="back" />
          <PaginationArrow as="a" href="?page=3" label="Go to next page" variant="forward" />
        </PaginationItems>
      </Pagination>
    </Stack>
  );
}
