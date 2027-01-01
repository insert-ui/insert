import {
  Pagination,
  PaginationArrow,
  PaginationItems,
  PaginationLabel,
  Text,
} from "@insert-ui/react";

export default function PaginationWithCustomLabelsExample() {
  return (
    <>
      <Pagination label="Monthly activity">
        <PaginationItems>
          <PaginationArrow label="Go to previous month" variant="back" visibleLabel="Previous" />
          <PaginationLabel>February 2021</PaginationLabel>
          <PaginationArrow label="Go to next month" variant="forward" visibleLabel="Next" />
        </PaginationItems>
      </Pagination>
      <Text as="span" color="colorTextWeak" display="block" marginTop="space90">
        Will pressing the “Next” button take you to January or March?
      </Text>
    </>
  );
}
