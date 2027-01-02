import {
  Badge,
  Box,
  Button,
  Icon,
  Modal,
  ModalBody,
  ModalFooter,
  ModalFooterActions,
  ModalHeader,
  ModalHeading,
  Paragraph,
} from "@insert-ui/react";
import IconSparkles from "@tabler/icons-react/icons/IconSparkles";
import { useId, useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function BadgeWithButtonFunctionalityExample() {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const container = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);
  const heading = useId();

  return (
    <Box display="flex" gap="space80" ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Badge aria-haspopup="dialog" as="button" onClick={() => setIsOpen(true)} variant="new">
          <Icon decorative icon={IconSparkles} />
          Beta
        </Badge>
        <Modal aria-labelledby={heading} isOpen={isOpen} onDismiss={close}>
          <ModalHeader i18nDismissLabel="Close modal">
            <ModalHeading as="h4" id={heading}>
              Beta mode
            </ModalHeading>
          </ModalHeader>
          <ModalBody>
            <Paragraph marginBottom="space0">
              This product is in beta. We’re still working out the details. Let us know if you find
              a bug.
            </Paragraph>
          </ModalBody>
          <ModalFooter>
            <ModalFooterActions>
              <Button onPress={close} variant="primary">
                Got it
              </Button>
            </ModalFooterActions>
          </ModalFooter>
        </Modal>
      </UNSAFE_PortalProvider>
      <Badge
        aria-controls={id}
        aria-expanded={expanded}
        as="button"
        onClick={(event) => event.currentTarget.focus()}
        popoverTarget={id}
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
        onToggle={(event) => setExpanded(event.newState === "open")}
        padding="space50"
        popover="auto"
      >
        This product is in beta. We’re still working out the details. Let us know if you find a bug.
      </Box>
    </Box>
  );
}
