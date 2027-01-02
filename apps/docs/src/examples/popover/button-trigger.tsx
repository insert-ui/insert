import { Box, DialogTrigger, Popover, PopoverDialog, Button, Icon } from "@insert-ui/react";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import IconPlus from "@tabler/icons-react/icons/IconPlus";

export default function Example() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40" ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <DialogTrigger>
          <Button size="small">Open popover</Button>
          <Popover>
            <PopoverDialog aria-label="About Popover" i18nDismissLabel="Close popover">
              Use this Insert popover in any of your applications.
            </PopoverDialog>
          </Popover>
        </DialogTrigger>
        <DialogTrigger>
          <Button size="icon_small" variant="secondary_icon">
            <Icon decorative={false} icon={IconPlus} title="Open popover" />
          </Button>
          <Popover>
            <PopoverDialog aria-label="About Popover" i18nDismissLabel="Close popover">
              Use this Insert popover in any of your applications.
            </PopoverDialog>
          </Popover>
        </DialogTrigger>
        <DialogTrigger>
          <Button size="reset" variant="reset">
            Open popover
          </Button>
          <Popover>
            <PopoverDialog aria-label="About Popover" i18nDismissLabel="Close popover">
              Use this Insert popover in any of your applications.
            </PopoverDialog>
          </Popover>
        </DialogTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
