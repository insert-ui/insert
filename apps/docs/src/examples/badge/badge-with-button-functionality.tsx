import { Badge, Box, Icon, Heading, Paragraph, Button } from "@insert-ui/react";
import IconSparkles from "@tabler/icons-react/icons/IconSparkles";
import { useId, useRef } from "react";

export default function BadgeWithButtonFunctionalityExample() {
  const details = useRef<HTMLDivElement>(null);
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useId();

  return (
    <Box display="flex" gap="space80">
      <Badge
        aria-haspopup="dialog"
        as="button"
        onClick={() => dialog.current?.showModal()}
        variant="new"
      >
        <Icon decorative icon={IconSparkles} />
        Beta
      </Badge>
      <Box
        aria-labelledby={heading}
        as="dialog"
        backgroundColor="colorBackgroundBody"
        color="colorText"
        maxWidth="size40"
        padding="space60"
        ref={dialog}
      >
        <Heading as="h4" id={heading} variant="heading40">
          Beta mode
        </Heading>
        <Paragraph>
          This product is in beta. We’re still working out the details. Let us know if you find a
          bug.
        </Paragraph>
        <Button onClick={() => dialog.current?.close()} variant="primary">
          Got it
        </Button>
      </Box>
      <Badge
        aria-controls={id}
        as="button"
        onClick={() => details.current?.togglePopover()}
        variant="new"
      >
        <Icon decorative icon={IconSparkles} />
        Beta
      </Badge>
      <Box
        as="div"
        backgroundColor="colorBackgroundBody"
        color="colorText"
        id={id}
        maxWidth="size40"
        padding="space50"
        popover="auto"
        ref={details}
      >
        This product is in beta. We’re still working out the details. Let us know if you find a bug.
      </Box>
    </Box>
  );
}
