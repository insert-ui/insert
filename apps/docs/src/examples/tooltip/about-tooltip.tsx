import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Box, Button, Tooltip } from "@insert-ui/react";

export default function Action() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Tooltip text="Black Lives Matter. We stand with the Black community.">
          <Button variant="primary">✊ Action</Button>
        </Tooltip>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
