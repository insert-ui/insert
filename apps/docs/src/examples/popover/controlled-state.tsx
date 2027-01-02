import { Box, DialogTrigger, Popover, PopoverDialog, Button, Paragraph } from "@insert-ui/react";
import { useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function Example() {
  const container = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40" ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <DialogTrigger isOpen={open} onOpenChange={setOpen}>
          <Button>Open popover</Button>
          <Popover>
            <PopoverDialog aria-label="About Popover" i18nDismissLabel="Close popover">
              <Paragraph>Use this Insert popover in any of your applications.</Paragraph>
              <Button onPress={() => setOpen(false)}>Close popover on click</Button>
            </PopoverDialog>
          </Popover>
        </DialogTrigger>
        <Button onPress={() => setOpen(true)}>Open popover on click</Button>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
