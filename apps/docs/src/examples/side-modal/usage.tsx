import { DialogTrigger } from "react-aria-components/Dialog";
import {
  Box,
  Button,
  SideModal,
  SideModalBody,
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
        <DialogTrigger>
          <Button variant="primary">Open dialog</Button>
          <SideModal aria-label="My Dialog">
            <SideModalHeader i18nDismissLabel="Close dialog">
              <SideModalHeading>Dialog header</SideModalHeading>
            </SideModalHeader>
            <SideModalBody>Dialog content</SideModalBody>
          </SideModal>
        </DialogTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
