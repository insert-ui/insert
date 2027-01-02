import {
  Box,
  DialogTrigger,
  Popover,
  PopoverDialog,
  Button,
  Heading,
  Separator,
} from "@insert-ui/react";
import { useRef, useId } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function Example() {
  const container = useRef<HTMLDivElement>(null);
  const title = useId();

  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40" ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <DialogTrigger>
          <Button>✊ Action</Button>
          <Popover>
            <PopoverDialog aria-labelledby={title} i18nDismissLabel="Close message">
              <Heading as="h3" id={title} variant="heading30">
                Heads up!
              </Heading>
              <Separator marginY="space50" orientation="horizontal" />
              Black Lives Matter. We stand with the Black community.
              <Separator marginY="space50" orientation="horizontal" />
              <Button slot="close">Agree</Button>
            </PopoverDialog>
          </Popover>
        </DialogTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
