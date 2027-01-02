import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { useRef } from "react";
import { DialogTrigger, Dialog } from "react-aria-components/Dialog";
import { Popover } from "react-aria-components/Popover";
import {
  Box,
  Button,
  Combobox,
  ComboboxInput,
  ComboboxListbox,
  ComboboxListboxOption,
  ComboboxPopover,
} from "@insert-ui/react";
import { Label } from "react-aria-components/Label";

const items = ["Alert", "Heading", "List", "Paragraph"];

export default function Example() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <DialogTrigger>
          <Button variant="primary">Open</Button>
          <Popover>
            <Box
              aria-label="Item preferences"
              as={Dialog}
              backgroundColor="colorBackgroundBody"
              boxShadow="shadowElevation10"
              padding="space50"
              width="size30"
            >
              <Combobox menuTrigger="focus" selectionMode="multiple">
                <Box
                  as={Label}
                  display="block"
                  fontWeight="fontWeightMedium"
                  marginBottom="space20"
                >
                  Select an item
                </Box>
                <ComboboxInput
                  pills={{
                    i18nKeyboardControls:
                      "Use Left and Right to move. Press Delete or Backspace to remove.",
                    i18nSelectedItemsLabel: "Selected components",
                  }}
                />
                <ComboboxPopover>
                  <ComboboxListbox>
                    {items.map((item) => (
                      <ComboboxListboxOption id={item} key={item} textValue={item}>
                        {item}
                      </ComboboxListboxOption>
                    ))}
                  </ComboboxListbox>
                </ComboboxPopover>
              </Combobox>
            </Box>
          </Popover>
        </DialogTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
