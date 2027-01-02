import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Box, Button, Tooltip, TooltipTrigger } from "@insert-ui/react";

export default function Placement() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <TooltipTrigger>
          <Button variant="primary">Open Tooltip</Button>
          <Tooltip placement="right">Welcome to Insert!</Tooltip>
        </TooltipTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
