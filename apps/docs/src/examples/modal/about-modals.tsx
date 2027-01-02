import {
  Box,
  Button,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalFooterActions,
  ModalHeader,
  ModalHeading,
  Option,
  Paragraph,
  Select,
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
          Open modal
        </Button>
        <Modal
          ariaLabelledby={modalHeadingID}
          isOpen={isOpen}
          onDismiss={handleClose}
          size="default"
        >
          <ModalHeader i18nDismissLabel="Close modal">
            <ModalHeading as="h3" id={modalHeadingID}>
              Choose an author
            </ModalHeading>
          </ModalHeader>
          <ModalBody>
            <Paragraph>
              “If there’s a book that you want to read, but it hasn’t been written yet, then you
              must write it.” — Toni Morrison
            </Paragraph>

            <Label htmlFor={modalHeadingID + "-author"}>Choose an author</Label>
            <Select id={modalHeadingID + "-author"}>
              <Option value="baldwin">James Baldwin</Option>
              <Option value="brown">adrienne maree brown</Option>
              <Option value="butler">Octavia Butler</Option>
              <Option value="coates">Ta-Nehisi Coates</Option>
              <Option value="lorde">Audre Lorde</Option>
              <Option value="nnedi">Nnedi Okorafor</Option>
            </Select>
          </ModalBody>
          <ModalFooter>
            <ModalFooterActions>
              <Button onPress={handleClose} variant="secondary">
                Cancel
              </Button>
              <Button onPress={handleClose} variant="primary">
                Done
              </Button>
            </ModalFooterActions>
          </ModalFooter>
        </Modal>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
