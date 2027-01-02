import {
  Box,
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalFooterActions,
  ModalHeader,
  ModalHeading,
} from "@insert-ui/react";
import { useId, useState, useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function ModalTrigger() {
  const container = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);
  const modalHeadingID = useId();

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Button onPress={handleOpen} variant="primary">
          New Project
        </Button>
        <Modal
          ariaLabelledby={modalHeadingID}
          isOpen={isOpen}
          onDismiss={handleClose}
          size="default"
        >
          <ModalHeader i18nDismissLabel="Close modal">
            <ModalHeading as="h3" id={modalHeadingID}>
              Create new project
            </ModalHeading>
          </ModalHeader>
          <ModalBody />
          <ModalFooter>
            <ModalFooterActions>
              <Button onPress={handleClose} variant="secondary">
                Cancel
              </Button>
              <Button onPress={handleClose} variant="primary">
                Submit
              </Button>
            </ModalFooterActions>
          </ModalFooter>
        </Modal>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
