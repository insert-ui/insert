import { DialogTrigger } from "react-aria-components/Dialog";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import {
  MinimizableDialog,
  Button,
  MinimizableDialogHeader,
  MinimizableDialogContent,
  Box,
  ButtonGroup,
  Icon,
} from "@insert-ui/react";

export default function Example() {
  return (
    <ButtonGroup aria-label="Dialog triggers" columnGap="space70">
      <DialogTrigger>
        <Button variant="primary">Open dialog</Button>
        <MinimizableDialog aria-label="Dialog">
          <MinimizableDialogHeader i18nDismissLabel="Close" i18nMinimizeLabel="Minimize">
            Dialog
          </MinimizableDialogHeader>
          <MinimizableDialogContent>
            <Box padding="space70">Use this Insert dialog in any application.</Box>
          </MinimizableDialogContent>
        </MinimizableDialog>
      </DialogTrigger>
      <DialogTrigger>
        <Button aria-label="Open dialog" size="icon_small" variant="secondary_icon">
          <Icon decorative icon={IconPlus} />
        </Button>
        <MinimizableDialog aria-label="Dialog">
          <MinimizableDialogHeader i18nDismissLabel="Close" i18nMinimizeLabel="Minimize">
            Dialog
          </MinimizableDialogHeader>
          <MinimizableDialogContent>
            <Box padding="space70">Use this Insert dialog in any application.</Box>
          </MinimizableDialogContent>
        </MinimizableDialog>
      </DialogTrigger>
      <DialogTrigger>
        <Button size="reset" variant="reset">
          Open dialog
        </Button>
        <MinimizableDialog aria-label="Dialog">
          <MinimizableDialogHeader i18nDismissLabel="Close" i18nMinimizeLabel="Minimize">
            Dialog
          </MinimizableDialogHeader>
          <MinimizableDialogContent>
            <Box padding="space70">Use this Insert dialog in any application.</Box>
          </MinimizableDialogContent>
        </MinimizableDialog>
      </DialogTrigger>
    </ButtonGroup>
  );
}
