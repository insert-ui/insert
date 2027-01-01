import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Box, Button, Tooltip } from "@insert-ui/react";

export default function Fade() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Tooltip
          text="Save a copy to your device."
          {...{
            "@media (prefers-reduced-motion: no-preference)": {
              "&[data-entering], &[data-exiting]": { opacity: 0 },
              transition: "opacity 200ms ease",
            },
          }}
        >
          <Button variant="primary">Download</Button>
        </Tooltip>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
