import { AlertDialog, Box, Button } from "@insert-ui/react";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { DialogTrigger } from "react-aria-components/Dialog";

export default function DeleteData() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <DialogTrigger>
          <Button variant="destructive">Delete user data</Button>
          <AlertDialog
            destructive
            heading="Delete data"
            i18nConfirmLabel="Delete"
            i18nDismissLabel="Cancel"
            onConfirm={(close) => close()}
          >
            Are you sure you want to delete this data? This action cannot be undone.
          </AlertDialog>
        </DialogTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
