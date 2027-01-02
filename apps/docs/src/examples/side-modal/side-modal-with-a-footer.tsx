import { DialogTrigger } from "react-aria-components/Dialog";
import {
  Box,
  Button,
  Paragraph,
  SideModal,
  SideModalBody,
  SideModalFooter,
  SideModalFooterActions,
  SideModalHeader,
  SideModalHeading,
} from "@insert-ui/react";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function WithFooter() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <DialogTrigger>
          <Button variant="primary">Open dialog</Button>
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
                <Button slot="close" variant="primary">
                  Primary action
                </Button>
                <Button slot="close" variant="secondary">
                  Secondary action
                </Button>
              </SideModalFooterActions>
            </SideModalFooter>
          </SideModal>
        </DialogTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
