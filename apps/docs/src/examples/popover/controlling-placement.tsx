import { Box, DialogTrigger, Popover, PopoverDialog, Button } from "@insert-ui/react";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function Example() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box
      alignItems="flex-start"
      display="flex"
      flexDirection={{ base: "column", md: "row" }}
      flexWrap="wrap"
      gap="space40"
      ref={container}
    >
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        {(["top start", "right top", "bottom start", "left top"] as const).map((placement) => (
          <DialogTrigger key={placement}>
            <Button>Open {placement.split(" ")[0]}</Button>
            <Popover placement={placement} width={{ base: "size20", md: "size40" }}>
              <PopoverDialog aria-label="About Popover" i18nDismissLabel="Close popover">
                Use this Insert popover in any of your applications.
              </PopoverDialog>
            </Popover>
          </DialogTrigger>
        ))}
      </UNSAFE_PortalProvider>
    </Box>
  );
}
