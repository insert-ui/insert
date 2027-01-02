import {
  Box,
  Button,
  Input,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalFooterActions,
  ModalHeader,
  ModalHeading,
  Text,
} from "@insert-ui/react";
import { useId, useState, useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function ModalTrigger() {
  const container = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);
  const modalHeadingID = useId();

  const [documentName, setDocumentName] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const documentNameInputID = useId();
  const address1InputID = useId();
  const address2InputID = useId();

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Button onPress={handleOpen} variant="primary">
          Add supporting document
        </Button>
        <Modal ariaLabelledby={modalHeadingID} isOpen={isOpen} onDismiss={handleClose} size="wide">
          <ModalHeader i18nDismissLabel="Close modal">
            <ModalHeading as="h3" id={modalHeadingID}>
              Add supporting document
            </ModalHeading>
          </ModalHeader>
          <ModalBody>
            <Box display="grid" gap="space50" gridTemplateColumns={["1fr", "1fr 1fr"]}>
              <Box>
                <Box marginBottom="space50">
                  <Label htmlFor={documentNameInputID}>Supporting document name</Label>
                  <Input
                    id={documentNameInputID}
                    onChange={(e) => setDocumentName(e.currentTarget.value)}
                    type="text"
                    value={documentName}
                  />
                </Box>
                <Box marginBottom="space50">
                  <Label htmlFor={address1InputID}>Address 1</Label>
                  <Input
                    id={address1InputID}
                    onChange={(e) => setAddress1(e.currentTarget.value)}
                    type="text"
                    value={address1}
                  />
                </Box>
                <Box>
                  <Label htmlFor={address2InputID}>Address 2</Label>
                  <Input
                    id={address2InputID}
                    onChange={(e) => setAddress2(e.currentTarget.value)}
                    type="text"
                    value={address2}
                  />
                </Box>
              </Box>
              <Box>
                <Box
                  alignItems="center"
                  backgroundColor="colorBackground"
                  display="flex"
                  height="size20"
                  justifyContent="center"
                >
                  <Text as="p" textAlign="center">
                    Upload supporting document
                  </Text>
                </Box>
              </Box>
            </Box>
          </ModalBody>
          <ModalFooter>
            <ModalFooterActions>
              <Button onPress={handleClose} variant="secondary">
                Cancel
              </Button>
              <Button onPress={handleClose} variant="primary">
                Add document
              </Button>
            </ModalFooterActions>
          </ModalFooter>
        </Modal>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
