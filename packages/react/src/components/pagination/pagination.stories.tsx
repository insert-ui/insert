import {
  Pagination,
  PaginationItems,
  PaginationLabel,
  PaginationArrow,
  PaginationNumbers,
  PaginationNumber,
  PaginationEllipsis,
  Stack,
} from "@insert-ui/react";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Pagination" });

function Results({ numbered }: { numbered: boolean }) {
  const [page, setPage] = useState(2);

  return (
    <Pagination label={numbered ? "Messages" : "Events"}>
      <PaginationItems>
        <PaginationArrow
          disabled={page === 1}
          label="Previous page"
          onClick={() => setPage(page - 1)}
          variant="back"
        />
        {numbered ? (
          <PaginationNumbers pageLabel={`Page ${page} of 5`}>
            {[1, 2, 3, 4, 5].map((n) => (
              <PaginationNumber
                isCurrent={page === n}
                key={n}
                label={`Page ${n}`}
                onClick={() => setPage(n)}
              >
                {n}
              </PaginationNumber>
            ))}
          </PaginationNumbers>
        ) : (
          <PaginationLabel>Page {page}</PaginationLabel>
        )}
        <PaginationArrow
          disabled={page === 5}
          label="Next page"
          onClick={() => setPage(page + 1)}
          variant="forward"
        />
      </PaginationItems>
    </Pagination>
  );
}

export const Buttons = meta.story({
  render: () => (
    <Stack gap="space70" orientation="vertical">
      <Results numbered={false} />
      <Results numbered />
    </Stack>
  ),
});

export const Links = meta.story({
  render: () => (
    <Pagination label="Search results">
      <PaginationItems>
        <PaginationArrow
          as="a"
          href="#page-1"
          label="Previous page"
          variant="back"
          visibleLabel="Previous"
        />
        <PaginationNumbers>
          <PaginationNumber as="a" href="#page-1" label="Page 1">
            1
          </PaginationNumber>
          <PaginationNumber as="a" href="#page-2" isCurrent label="Page 2">
            2
          </PaginationNumber>
          <PaginationEllipsis label="Pages 3 to 8" />
          <PaginationNumber as="a" href="#page-9" label="Page 9">
            9
          </PaginationNumber>
        </PaginationNumbers>
        <PaginationArrow
          as="a"
          href="#page-3"
          label="Next page"
          variant="forward"
          visibleLabel="Next"
        />
      </PaginationItems>
    </Pagination>
  ),
});

export const RightToLeft = meta.story({
  render: () => (
    <Pagination dir="rtl" label="الصفحات" lang="ar">
      <PaginationItems>
        <PaginationArrow label="السابق" variant="back" />
        <PaginationLabel>٢</PaginationLabel>
        <PaginationArrow label="التالي" variant="forward" />
      </PaginationItems>
    </Pagination>
  ),
});

export const ArrowStates = meta.story({
  render: () => (
    <Pagination element="TEMPLATES" label="Templates">
      <PaginationItems columnGap="space40">
        <PaginationArrow
          isHovered
          label="Newer templates"
          variant="back"
          visibleLabel="Newer templates"
        />
        <PaginationLabel fontWeight="fontWeightMedium">51–100 of 500+</PaginationLabel>
        <PaginationArrow
          isFocused
          isHovered
          label="Older templates"
          variant="forward"
          visibleLabel="Older templates"
        />
      </PaginationItems>
    </Pagination>
  ),
});

export const Boundaries = meta.story({
  render: () => (
    <Pagination label="First page">
      <PaginationItems>
        <PaginationArrow as="a" disabled href="#page-1" label="Previous page" variant="back" />
        <PaginationArrow label="Next page" variant="forward" />
      </PaginationItems>
    </Pagination>
  ),
});
