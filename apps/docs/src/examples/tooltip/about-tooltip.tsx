import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Box, Button, Tooltip, TooltipTrigger } from "@insert-ui/react";

export default function Action() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <TooltipTrigger>
          <Button variant="primary">✊ Action</Button>
          <Tooltip>Black Lives Matter. We stand with the Black community.</Tooltip>
        </TooltipTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
