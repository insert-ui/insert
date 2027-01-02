import {
  Box,
  SideModal,
  SideModalBody,
  SideModalButton,
  SideModalContainer,
  SideModalHeader,
  SideModalHeading,
} from "@insert-ui/react";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function SideModalExample() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <SideModalContainer>
          <SideModalButton variant="primary">Open dialog</SideModalButton>
          <SideModal aria-label="My Dialog">
            <SideModalHeader i18nDismissLabel="Close dialog">
              <SideModalHeading>Dialog header</SideModalHeading>
            </SideModalHeader>
            <SideModalBody>Dialog content</SideModalBody>
          </SideModal>
        </SideModalContainer>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
