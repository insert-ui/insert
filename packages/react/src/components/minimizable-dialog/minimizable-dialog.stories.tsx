import { useState } from "react";
import { DialogTrigger } from "react-aria-components/Dialog";
import {
  MinimizableDialog,
  MinimizableDialogHeader,
  MinimizableDialogContent,
  Box,
  Button,
  Input,
  Label,
  Tooltip,
  TooltipTrigger,
} from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Minimizable Dialog" });

function Chat({ minimized = false, open = false }: { minimized?: boolean; open?: boolean }) {
  return (
    <Box display="flex" flexWrap="wrap" gap="space40">
      <DialogTrigger defaultOpen={open}>
        <Button>Chat</Button>
        <MinimizableDialog aria-label="Live chat" defaultMinimized={minimized}>
          <MinimizableDialogHeader i18nDismissLabel="Close" i18nMinimizeLabel="Minimize">
            Live chat
          </MinimizableDialogHeader>
          <MinimizableDialogContent padding="space70">
            <Label htmlFor="question">Question</Label>
            <Input id="question" type="text" />
            <Box marginTop="space50">
              <TooltipTrigger>
                <Button>Send</Button>
                <Tooltip>Send your question to support.</Tooltip>
              </TooltipTrigger>
            </Box>
          </MinimizableDialogContent>
        </MinimizableDialog>
      </DialogTrigger>
      <Button variant="secondary">Continue browsing</Button>
    </Box>
  );
}

export const Closed = meta.story({ render: () => <Chat /> });

export const Expanded = meta.story({ render: () => <Chat open /> });

export const Minimized = meta.story({ render: () => <Chat minimized open /> });

function External() {
  const [minimized, setMinimized] = useState(false);

  return (
    <Box dir="rtl" lang="ar">
      <DialogTrigger defaultOpen>
        <Button variant="secondary">محادثة</Button>
        <MinimizableDialog
          aria-label="محادثة"
          isMinimized={minimized}
          onMinimizedChange={setMinimized}
          width="size30"
        >
          <MinimizableDialogHeader
            color="colorText"
            i18nDismissLabel="إغلاق"
            i18nMinimizeLabel="تصغير"
          >
            محادثة
          </MinimizableDialogHeader>
          <MinimizableDialogContent display="flex" padding="space50">
            <Button onPress={() => setMinimized(true)}>تصغير النافذة</Button>
          </MinimizableDialogContent>
        </MinimizableDialog>
      </DialogTrigger>
    </Box>
  );
}

export const RightToLeft = meta.story({ render: () => <External /> });
