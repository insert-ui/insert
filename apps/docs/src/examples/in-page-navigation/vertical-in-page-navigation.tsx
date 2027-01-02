import { Box, InPageNavigation, InPageNavigationItem } from "@insert-ui/react";

export default function Example() {
  return (
    <Box marginRight="space110">
      <InPageNavigation aria-label="Space settings" orientation="vertical">
        <InPageNavigationItem currentPage href="#space-name">
          Space name
        </InPageNavigationItem>
        <InPageNavigationItem href="#connection-policy">Connection policy</InPageNavigationItem>
        <InPageNavigationItem href="#labels">Labels</InPageNavigationItem>
      </InPageNavigation>
    </Box>
  );
}
