import {
  Box,
  Pagination,
  PaginationArrow,
  PaginationItems,
  PaginationNumber,
  PaginationNumbers,
  TBody,
  THead,
  Table,
  Td,
  Th,
  Tr,
} from "@insert-ui/react";
import { useState } from "react";

export default function PaginationWithTotalPageCountExample() {
  const [currentPage, setCurrentPage] = useState(1);
  const pages = [1, 2, 3, 4, 5];

  return (
    <>
      <Table aria-label="Daily message counts" scrollHorizontally>
        <THead>
          <Tr>
            <Th scope="col">Date</Th>
            <Th scope="col" textAlign="right">
              Message count
            </Th>
          </Tr>
        </THead>
        <TBody>
          {[3, 6, 13, 9].map((count, index) => (
            <Tr key={count}>
              <Td>Oct {21 - (currentPage - 1) * 4 - index}, 2020</Td>
              <Td textAlign="right">{count}</Td>
            </Tr>
          ))}
        </TBody>
      </Table>
      <Box display="flex" justifyContent="center" marginTop="space70">
        <Pagination label="Message counts">
          <PaginationItems>
            <PaginationArrow
              disabled={currentPage === 1}
              label="Go to previous page"
              onClick={() => setCurrentPage(currentPage - 1)}
              variant="back"
            />
            <PaginationNumbers>
              {pages.map((page) => (
                <PaginationNumber
                  isCurrent={page === currentPage}
                  key={page}
                  label={`Go to page ${page}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </PaginationNumber>
              ))}
            </PaginationNumbers>
            <PaginationArrow
              disabled={currentPage === 5}
              label="Go to next page"
              onClick={() => setCurrentPage(currentPage + 1)}
              variant="forward"
            />
          </PaginationItems>
        </Pagination>
      </Box>
    </>
  );
}
