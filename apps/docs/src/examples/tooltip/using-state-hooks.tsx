import { useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Box, Button, Stack, Tooltip, TooltipTrigger } from "@insert-ui/react";

export default function StateHookExample() {
  const [isOpen, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Stack gap="space60" orientation="horizontal">
          <TooltipTrigger isOpen={isOpen} onOpenChange={setOpen}>
            <Button variant="primary">Open tooltip</Button>
            <Tooltip>This should be visible by pressing another button.</Tooltip>
          </TooltipTrigger>
          <Button onPress={() => setOpen(true)} variant="secondary">
            Open tooltip on click
          </Button>
          <Button onPress={() => setOpen(false)} variant="secondary">
            Close tooltip on click
          </Button>
        </Stack>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
