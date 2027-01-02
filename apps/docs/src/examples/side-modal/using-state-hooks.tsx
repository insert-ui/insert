import {
  Box,
  Button,
  Paragraph,
  SideModal,
  SideModalBody,
  SideModalButton,
  SideModalContainer,
  SideModalHeader,
  SideModalHeading,
  useSideModalState,
} from "@insert-ui/react";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function StateHook() {
  const container = useRef<HTMLDivElement>(null);
  const dialog = useSideModalState();

  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space70" ref={container}>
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
              <Button onPress={dialog.close}>Close dialog</Button>
            </SideModalBody>
          </SideModal>
        </SideModalContainer>
        <Button onPress={dialog.open}>Open with state</Button>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
