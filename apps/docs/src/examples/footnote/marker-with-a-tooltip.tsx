import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Box, Footnote } from "@insert-ui/react";

export default function Example() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Footnote tooltipText="This is a footnote">12</Footnote>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
