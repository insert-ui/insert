import { InPageNavigation, InPageNavigationItem } from "@insert-ui/react";

export default function Example() {
  return (
    <InPageNavigation aria-label="My pages">
      <InPageNavigationItem href="#home">Home</InPageNavigationItem>
      <InPageNavigationItem currentPage href="#about">
        About
      </InPageNavigationItem>
    </InPageNavigation>
  );
}
