import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Box, Button, Stack, Tooltip, useTooltipState } from "@insert-ui/react";

export default function StateHookExample() {
  const tooltip = useTooltipState();
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Stack gap="space60" orientation="horizontal">
          <Tooltip state={tooltip} text="This should be visible by pressing another button.">
            <Button variant="primary">Open tooltip</Button>
          </Tooltip>
          <Button onPress={tooltip.show} variant="secondary">
            Open tooltip on click
          </Button>
          <Button onPress={tooltip.hide} variant="secondary">
            Close tooltip on click
          </Button>
        </Stack>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
