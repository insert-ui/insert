import {
  MinimizableDialog,
  MinimizableDialogButton,
  MinimizableDialogContainer,
  MinimizableDialogHeader,
  MinimizableDialogContent,
  Box,
  Button,
  useMinimizableDialogState,
} from "@insert-ui/react";

export default function Example() {
  const dialog = useMinimizableDialogState();

  return (
    <Box display="flex" flexDirection="column" rowGap="space70">
      <Box>
        <MinimizableDialogContainer state={dialog}>
          <MinimizableDialogButton variant="primary">
            Minimizable Dialog Button
          </MinimizableDialogButton>
          <MinimizableDialog aria-label="Dialog">
            <MinimizableDialogHeader i18nDismissLabel="Close" i18nMinimizeLabel="Minimize">
              Dialog
            </MinimizableDialogHeader>
            <MinimizableDialogContent>
              <Box padding="space70">Use this Insert dialog in any application.</Box>
            </MinimizableDialogContent>
          </MinimizableDialog>
        </MinimizableDialogContainer>
      </Box>
      <Box>
        <Button onPress={() => dialog.show()} variant="primary">
          Open dialog
        </Button>
      </Box>
      <Box>
        <Button onPress={() => dialog.hide()} variant="primary">
          Close dialog
        </Button>
      </Box>
      <Box>
        <Button onPress={() => dialog.minimize()} variant="primary">
          Minimize dialog
        </Button>
      </Box>
      <Box>
        <Button onPress={() => dialog.expand()} variant="primary">
          Expand dialog
        </Button>
      </Box>
    </Box>
  );
}
