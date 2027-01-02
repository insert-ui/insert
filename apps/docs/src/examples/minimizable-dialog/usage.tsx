import {
  Box,
  MinimizableDialog,
  MinimizableDialogButton,
  MinimizableDialogContainer,
  MinimizableDialogHeader,
  MinimizableDialogContent,
} from "@insert-ui/react";

export default function Example() {
  return (
    <Box>
      <MinimizableDialogContainer>
        <MinimizableDialogButton variant="primary">Open dialog</MinimizableDialogButton>
        <MinimizableDialog aria-label="My Dialog">
          <MinimizableDialogHeader i18nDismissLabel="Close" i18nMinimizeLabel="Minimize">
            Dialog header
          </MinimizableDialogHeader>
          <MinimizableDialogContent>Dialog content</MinimizableDialogContent>
        </MinimizableDialog>
      </MinimizableDialogContainer>
    </Box>
  );
}
