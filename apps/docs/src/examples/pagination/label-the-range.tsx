import { Pagination, PaginationArrow, PaginationItems, PaginationLabel } from "@insert-ui/react";

export default function LabelTheRangeExample() {
  return (
    <Pagination label="Templates">
      <PaginationItems>
        <PaginationArrow
          label="Go to newer templates"
          variant="back"
          visibleLabel="Newer templates"
        />
        <PaginationLabel>51–100 of 500+ templates</PaginationLabel>
        <PaginationArrow
          label="Go to older templates"
          variant="forward"
          visibleLabel="Older templates"
        />
      </PaginationItems>
    </Pagination>
  );
}
