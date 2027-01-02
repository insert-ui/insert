import { InPageNavigation, InPageNavigationItem } from "@insert-ui/react";

export default function Example() {
  return (
    <InPageNavigation aria-label="Privacy" variant="fullWidth">
      <InPageNavigationItem currentPage href="#home">
        Home
      </InPageNavigationItem>
      <InPageNavigationItem href="#detection">Detection</InPageNavigationItem>
      <InPageNavigationItem href="#settings">Settings</InPageNavigationItem>
    </InPageNavigation>
  );
}
