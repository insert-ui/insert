import {
  AlertDialog,
  Box,
  Button,
  Heading,
  Modal,
  ModalBody,
  ModalFooter,
  ModalFooterActions,
  ModalHeader,
  ModalHeading,
  Paragraph,
} from "@insert-ui/react";
import { useId, useState, useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { DialogTrigger } from "react-aria-components/Dialog";

export default function SubmitFromModal() {
  const [open, setOpen] = useState(false);
  const title = useId();
  const closeModal = () => setOpen(false);
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Button onPress={() => setOpen(true)}>Open modal</Button>
        <Modal aria-labelledby={title} isOpen={open} onDismiss={closeModal}>
          <ModalHeader i18nDismissLabel="Close modal">
            <ModalHeading id={title}>Modal heading</ModalHeading>
          </ModalHeader>
          <ModalBody>
            <Heading as="h3" variant="heading40">
              Open alert dialog
            </Heading>
            <Paragraph>Choose Submit to open the alert dialog.</Paragraph>
          </ModalBody>
          <ModalFooter>
            <ModalFooterActions>
              <Button onPress={closeModal} variant="secondary">
                Cancel
              </Button>
              <DialogTrigger>
                <Button variant="primary">Submit</Button>
                <AlertDialog
                  heading="Submit application"
                  i18nConfirmLabel="Submit"
                  i18nDismissLabel="Cancel"
                  onConfirm={(close) => close()}
                >
                  Are you sure you want to submit this application? No information can be changed
                  after submitting.
                </AlertDialog>
              </DialogTrigger>
            </ModalFooterActions>
          </ModalFooter>
        </Modal>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
