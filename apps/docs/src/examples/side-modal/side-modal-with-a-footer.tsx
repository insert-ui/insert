import {
  Box,
  Button,
  Paragraph,
  SideModal,
  SideModalBody,
  SideModalButton,
  SideModalContainer,
  SideModalFooter,
  SideModalFooterActions,
  SideModalHeader,
  SideModalHeading,
  useSideModalState,
} from "@insert-ui/react";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function WithFooter() {
  const container = useRef<HTMLDivElement>(null);
  const dialog = useSideModalState();

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <SideModalContainer state={dialog}>
          <SideModalButton variant="primary">Open dialog</SideModalButton>
          <SideModal aria-label="Basic Side Modal">
            <SideModalHeader i18nDismissLabel="Close dialog">
              <SideModalHeading>Heading</SideModalHeading>
            </SideModalHeader>
            <SideModalBody>
              <Paragraph>
                A modal opens above the main content. Finish the task in the dialog before you
                return to the page.
              </Paragraph>
              <Paragraph>
                Choose content that fits the task. Use paragraphs to explain a record or form inputs
                to let someone edit it.
              </Paragraph>
            </SideModalBody>
            <SideModalFooter>
              <SideModalFooterActions>
                <Button onPress={dialog.close} variant="primary">
                  Primary action
                </Button>
                <Button onPress={dialog.close} variant="secondary">
                  Secondary action
                </Button>
              </SideModalFooterActions>
            </SideModalFooter>
          </SideModal>
        </SideModalContainer>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
