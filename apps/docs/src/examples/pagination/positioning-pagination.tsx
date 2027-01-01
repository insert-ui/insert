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
  Text,
  Th,
  Tr,
} from "@insert-ui/react";
import { useState } from "react";

export default function PositioningPaginationExample() {
  const [currentPage, setCurrentPage] = useState(1);
  const pages = [1, 2, 3, 4];

  const messages = [
    "SM0yc4mxi6cn4z13bte7qmflc2drc85mlp",
    "SMl29llgoihx286uhxfb0yc5n0sg391x5n",
    "SMxarke3v30fv17hauqn86a7nhgm3b5d87",
    "SM0yc4mxi6cn4z13bte7qmflc2drc85mlp",
    "SMl29llgoihx286uhxfb0yc5n0sg391x5n",
  ];

  return (
    <>
      <Table aria-label="Message details" scrollHorizontally>
        <THead>
          <Tr>
            <Th scope="col">Date</Th>
            <Th scope="col">SID</Th>
            <Th scope="col">From</Th>
          </Tr>
        </THead>
        <TBody>
          {messages.map((sid, index) => (
            <Tr key={index}>
              <Td>
                <Text as="p">16:24:28 PDT</Text>
                <Text as="p">2020-09-{18 - currentPage}</Text>
              </Td>
              <Td>
                <Text as="span" fontFamily="fontFamilyCode">
                  {sid}
                </Text>
              </Td>
              <Td>(602) 609-6747</Td>
            </Tr>
          ))}
        </TBody>
      </Table>
      <Box display="flex" justifyContent="center" marginTop="space70">
        <Pagination label="Message history">
          <PaginationItems>
            <PaginationArrow
              disabled={currentPage === 1}
              label="Go to previous page"
              onClick={() => setCurrentPage(currentPage - 1)}
              variant="back"
            />
            <PaginationNumbers
              pageLabel={`${currentPage * 5 - 4}–${currentPage * 5} of 20 results`}
            >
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
              disabled={currentPage === 4}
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
