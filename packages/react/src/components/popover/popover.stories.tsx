import {
  Box,
  Button,
  DialogTrigger,
  Popover,
  PopoverBadgeButton,
  PopoverDialog,
  FormPillGroup,
  FormPill,
} from "@insert-ui/react";
import { useRef, useState, type ReactNode } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Popover" });

function Themed({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box display="flex" flexWrap="wrap" gap="space40" padding="space90" ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        {children}
      </UNSAFE_PortalProvider>
    </Box>
  );
}

export const Placement = meta.story({
  render: () => (
    <Themed>
      {(["top", "right", "bottom", "left"] as const).map((placement) => (
        <DialogTrigger key={placement}>
          <Button>Open {placement}</Button>
          <Popover offset={12} placement={placement} width={{ base: "size20", md: "size30" }}>
            {({ placement: side }) => (
              <PopoverDialog aria-label="Position" i18nDismissLabel="Close">
                The panel opened on the {side}.
              </PopoverDialog>
            )}
          </Popover>
        </DialogTrigger>
      ))}
    </Themed>
  ),
});

export const Badge = meta.story({
  render: () => (
    <Themed>
      <DialogTrigger defaultOpen>
        <PopoverBadgeButton variant="new">Beta</PopoverBadgeButton>
        <Popover>
          <PopoverDialog aria-label="Modo beta" i18nDismissLabel="Cerrar">
            {({ close }) => <Button onPress={close}>Entendido</Button>}
          </PopoverDialog>
        </Popover>
      </DialogTrigger>
    </Themed>
  ),
});

function Filter() {
  const pill = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <Themed>
      <FormPillGroup aria-label="Filters" i18nKeyboardControls="Press Enter to edit.">
        <FormPill id="status" onAction={() => setOpen(true)} ref={pill}>
          Status
        </FormPill>
      </FormPillGroup>
      <Popover isOpen={open} onOpenChange={setOpen} triggerRef={pill}>
        <PopoverDialog aria-label="Status" i18nDismissLabel="Close filter">
          Show active accounts.
        </PopoverDialog>
      </Popover>
    </Themed>
  );
}

export const FormPillTrigger = meta.story({ render: () => <Filter /> });
