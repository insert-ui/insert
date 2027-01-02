import IconPlus from "@tabler/icons-react/icons/IconPlus";
import {
  MinimizableDialog,
  MinimizableDialogButton,
  MinimizableDialogContainer,
  MinimizableDialogHeader,
  MinimizableDialogContent,
  Box,
  ButtonGroup,
  Icon,
} from "@insert-ui/react";

export default function Example() {
  return (
    <ButtonGroup aria-label="Dialog triggers" columnGap="space70">
      <MinimizableDialogContainer>
        <MinimizableDialogButton variant="primary">Open dialog</MinimizableDialogButton>
        <MinimizableDialog aria-label="Dialog">
          <MinimizableDialogHeader i18nDismissLabel="Close" i18nMinimizeLabel="Minimize">
            Dialog
          </MinimizableDialogHeader>
          <MinimizableDialogContent>
            <Box padding="space70">Use this Insert dialog in any application.</Box>
          </MinimizableDialogContent>
        </MinimizableDialog>
      </MinimizableDialogContainer>
      <MinimizableDialogContainer>
        <MinimizableDialogButton
          aria-label="Open dialog"
          size="icon_small"
          variant="secondary_icon"
        >
          <Icon decorative icon={IconPlus} />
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
      <MinimizableDialogContainer>
        <MinimizableDialogButton size="reset" variant="reset">
          Open dialog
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
    </ButtonGroup>
  );
}
