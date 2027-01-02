import { InPageNavigation, InPageNavigationItem } from "@insert-ui/react";

export default function Example() {
  return (
    <InPageNavigation aria-label="Get started">
      <InPageNavigationItem currentPage href="#super-sim">
        Super SIM
      </InPageNavigationItem>
      <InPageNavigationItem href="#programmable-wireless">
        Programmable Wireless
      </InPageNavigationItem>
    </InPageNavigation>
  );
}
