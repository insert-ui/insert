import { useState } from "react";
import { DialogTrigger } from "react-aria-components/Dialog";
import {
  MinimizableDialog,
  MinimizableDialogHeader,
  MinimizableDialogContent,
  Box,
  Button,
} from "@insert-ui/react";

export default function Example() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);

  return (
    <Box display="flex" flexDirection="column" rowGap="space70">
      <Box>
        <DialogTrigger isOpen={open} onOpenChange={setOpen}>
          <Button variant="primary">Minimizable Dialog Button</Button>
          <MinimizableDialog
            aria-label="Dialog"
            isMinimized={minimized}
            onMinimizedChange={setMinimized}
          >
            <MinimizableDialogHeader i18nDismissLabel="Close" i18nMinimizeLabel="Minimize">
              Dialog
            </MinimizableDialogHeader>
            <MinimizableDialogContent>
              <Box padding="space70">Use this Insert dialog in any application.</Box>
            </MinimizableDialogContent>
          </MinimizableDialog>
        </DialogTrigger>
      </Box>
      <Box>
        <Button onPress={() => setOpen(true)} variant="primary">
          Open dialog
        </Button>
      </Box>
      <Box>
        <Button onPress={() => setOpen(false)} variant="primary">
          Close dialog
        </Button>
      </Box>
      <Box>
        <Button onPress={() => setMinimized(true)} variant="primary">
          Minimize dialog
        </Button>
      </Box>
      <Box>
        <Button onPress={() => setMinimized(false)} variant="primary">
          Expand dialog
        </Button>
      </Box>
    </Box>
  );
}
