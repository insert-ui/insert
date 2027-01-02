import {
  MinimizableDialog,
  MinimizableDialogButton,
  MinimizableDialogContainer,
  MinimizableDialogHeader,
  MinimizableDialogContent,
  Box,
  Button,
  Input,
  Label,
  Tooltip,
  useMinimizableDialogState,
} from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Minimizable Dialog" });

function Chat({ minimized = false, open = false }: { minimized?: boolean; open?: boolean }) {
  return (
    <Box display="flex" flexWrap="wrap" gap="space40">
      <MinimizableDialogContainer defaultOpen={open} minimized={minimized}>
        <MinimizableDialogButton>Chat</MinimizableDialogButton>
        <MinimizableDialog aria-label="Live chat">
          <MinimizableDialogHeader i18nDismissLabel="Close" i18nMinimizeLabel="Minimize">
            Live chat
          </MinimizableDialogHeader>
          <MinimizableDialogContent padding="space70">
            <Label htmlFor="question">Question</Label>
            <Input id="question" type="text" />
            <Box marginTop="space50">
              <Tooltip text="Send your question to support.">
                <Button>Send</Button>
              </Tooltip>
            </Box>
          </MinimizableDialogContent>
        </MinimizableDialog>
      </MinimizableDialogContainer>
      <Button variant="secondary">Continue browsing</Button>
    </Box>
  );
}

export const Closed = meta.story({ render: () => <Chat /> });

export const Expanded = meta.story({ render: () => <Chat open /> });

export const Minimized = meta.story({ render: () => <Chat minimized open /> });

function External() {
  const state = useMinimizableDialogState({ defaultOpen: true });

  return (
    <Box dir="rtl" lang="ar">
      <MinimizableDialogContainer state={state}>
        <MinimizableDialogButton variant="secondary">محادثة</MinimizableDialogButton>
        <MinimizableDialog aria-label="محادثة" width="size30">
          <MinimizableDialogHeader
            color="colorText"
            i18nDismissLabel="إغلاق"
            i18nMinimizeLabel="تصغير"
          >
            محادثة
          </MinimizableDialogHeader>
          <MinimizableDialogContent display="flex" padding="space50">
            <Button onPress={state.minimize}>تصغير النافذة</Button>
          </MinimizableDialogContent>
        </MinimizableDialog>
      </MinimizableDialogContainer>
    </Box>
  );
}

export const RightToLeft = meta.story({ render: () => <External /> });
