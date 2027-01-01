import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Box, Button, Tooltip } from "@insert-ui/react";

export default function TooltipExample() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Tooltip baseId="tooltip-example" text="Tooltip text...">
          <Button variant="primary">Open Tooltip</Button>
        </Tooltip>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
