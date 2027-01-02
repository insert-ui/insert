import { Box, Popover, PopoverDialog, Button, FormPill, FormPillGroup } from "@insert-ui/react";
import { useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function Example() {
  const container = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(true);
  const [shown, setShown] = useState(true);

  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40" ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        {shown ? (
          <>
            <FormPillGroup
              aria-label="Filters"
              i18nKeyboardControls="Press Enter to edit the filter or Delete to remove it."
              onSelectionChange={(keys) => setSelected(keys === "all" || keys.has("filter"))}
              selectedKeys={selected ? ["filter"] : []}
              selectionBehavior="replace"
              selectionMode="multiple"
            >
              <FormPill
                id="filter"
                onAction={() => setOpen(true)}
                onDismiss={() => setShown(false)}
                ref={pill}
              >
                Open popover
              </FormPill>
            </FormPillGroup>
            <Popover isOpen={open} onOpenChange={setOpen} triggerRef={pill}>
              <PopoverDialog aria-label="Filter" i18nDismissLabel="Close filter">
                <Button onPress={() => setSelected(!selected)} size="small">
                  Toggle Form Pill selection
                </Button>
              </PopoverDialog>
            </Popover>
          </>
        ) : (
          <Button onPress={() => setShown(true)}>Restore filter</Button>
        )}
      </UNSAFE_PortalProvider>
    </Box>
  );
}
