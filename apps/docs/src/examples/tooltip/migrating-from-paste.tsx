import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Box, Button, Tooltip, TooltipTrigger } from "@insert-ui/react";

export default function Fade() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <TooltipTrigger>
          <Button variant="primary">Download</Button>
          <Tooltip
            {...{
              "@media (prefers-reduced-motion: no-preference)": {
                "&[data-entering], &[data-exiting]": { opacity: 0 },
                transition: "opacity 200ms ease",
              },
            }}
          >
            Save a copy to your device.
          </Tooltip>
        </TooltipTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
