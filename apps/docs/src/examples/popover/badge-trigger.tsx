import {
  Box,
  DialogTrigger,
  Popover,
  PopoverDialog,
  PopoverBadgeButton,
  Icon,
} from "@insert-ui/react";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";
import IconAlertTriangle from "@tabler/icons-react/icons/IconAlertTriangle";
import IconSparkles from "@tabler/icons-react/icons/IconSparkles";

export default function Example() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40" ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <DialogTrigger>
          <PopoverBadgeButton variant="decorative10">Open popover</PopoverBadgeButton>
          <Popover>
            <PopoverDialog aria-label="About Popover" i18nDismissLabel="Close popover">
              Use this Insert popover in any of your applications.
            </PopoverDialog>
          </Popover>
        </DialogTrigger>
        <DialogTrigger>
          <PopoverBadgeButton variant="neutral">
            <Icon decorative={false} icon={IconInfoCircle} title="Information" />
            Open popover
          </PopoverBadgeButton>
          <Popover>
            <PopoverDialog aria-label="About Popover" i18nDismissLabel="Close popover">
              Use this Insert popover in any of your applications.
            </PopoverDialog>
          </Popover>
        </DialogTrigger>
        <DialogTrigger>
          <PopoverBadgeButton variant="warning">
            <Icon decorative={false} icon={IconAlertTriangle} title="Warning" />
            Open popover
          </PopoverBadgeButton>
          <Popover>
            <PopoverDialog aria-label="About Popover" i18nDismissLabel="Close popover">
              Use this Insert popover in any of your applications.
            </PopoverDialog>
          </Popover>
        </DialogTrigger>
        <DialogTrigger>
          <PopoverBadgeButton variant="new">
            <Icon decorative={false} icon={IconSparkles} title="New" />
            Open popover
          </PopoverBadgeButton>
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
