import {
  DialogTrigger,
  Popover,
  PopoverBadgeButton,
  PopoverDialog,
  Box,
  Icon,
  Heading,
  Paragraph,
  Card,
} from "@insert-ui/react";
import IconSparkles from "@tabler/icons-react/icons/IconSparkles";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function IdentifyAnItemAsABetaReleaseExample() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Card>
      <Box
        alignItems="flex-start"
        columnGap="space40"
        display="flex"
        flexWrap="wrap"
        ref={container}
      >
        <Heading as="h4" variant="heading40">
          Emergency Calling
        </Heading>
        <UNSAFE_PortalProvider getContainer={() => container.current}>
          <DialogTrigger>
            <PopoverBadgeButton variant="new">
              <Icon decorative icon={IconSparkles} />
              Beta
            </PopoverBadgeButton>
            <Popover>
              <PopoverDialog
                aria-label="Beta mode"
                i18nDismissLabel="Close beta details"
                maxWidth="size40"
              >
                This product is in beta. We’re still working out the details. Let us know if you
                find a bug.
              </PopoverDialog>
            </Popover>
          </DialogTrigger>
        </UNSAFE_PortalProvider>
      </Box>
      <Paragraph>
        Twilio’s Emergency Calling for SIP Trunking routes emergency calls to public safety
        answering points in the US, Canada and the UK.
      </Paragraph>
    </Card>
  );
}
