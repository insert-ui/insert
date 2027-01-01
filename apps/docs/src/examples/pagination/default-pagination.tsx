import { Pagination, PaginationArrow, PaginationItems, PaginationLabel } from "@insert-ui/react";
import { useState } from "react";

export default function DefaultPaginationExample() {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <Pagination label="Event log">
      <PaginationItems>
        <PaginationArrow
          disabled={currentPage === 1}
          label="Go to previous page"
          onClick={() => setCurrentPage(currentPage - 1)}
          variant="back"
        />
        <PaginationLabel>Page {currentPage}</PaginationLabel>
        <PaginationArrow
          disabled={currentPage === 5}
          label="Go to next page"
          onClick={() => setCurrentPage(currentPage + 1)}
          variant="forward"
        />
      </PaginationItems>
    </Pagination>
  );
}
