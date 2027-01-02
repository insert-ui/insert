import { AlertDialog, Box, Button } from "@insert-ui/react";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { DialogTrigger } from "react-aria-components/Dialog";

export default function SubmitApplication() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <DialogTrigger>
          <Button variant="primary">Open alert dialog</Button>
          <AlertDialog
            heading="Submit application"
            i18nConfirmLabel="Submit"
            i18nDismissLabel="Cancel"
            onConfirm={(close) => close()}
          >
            Are you sure you want to submit this application? No information can be changed after
            submitting.
          </AlertDialog>
        </DialogTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
