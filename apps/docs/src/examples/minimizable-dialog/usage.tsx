import { DialogTrigger } from "react-aria-components/Dialog";
import {
  Box,
  MinimizableDialog,
  Button,
  MinimizableDialogHeader,
  MinimizableDialogContent,
} from "@insert-ui/react";

export default function Example() {
  return (
    <Box>
      <DialogTrigger>
        <Button variant="primary">Open dialog</Button>
        <MinimizableDialog aria-label="My Dialog">
          <MinimizableDialogHeader i18nDismissLabel="Close" i18nMinimizeLabel="Minimize">
            Dialog header
          </MinimizableDialogHeader>
          <MinimizableDialogContent>Dialog content</MinimizableDialogContent>
        </MinimizableDialog>
      </DialogTrigger>
    </Box>
  );
}
