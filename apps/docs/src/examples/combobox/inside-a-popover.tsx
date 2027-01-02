import { Button as Trigger } from "react-aria-components/Button";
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
  Icon,
} from "@insert-ui/react";
import { Label } from "react-aria-components/Label";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";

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
              <Combobox menuTrigger="focus">
                <Box
                  as={Label}
                  display="block"
                  fontWeight="fontWeightMedium"
                  marginBottom="space20"
                >
                  Select an item
                </Box>
                <ComboboxInput
                  insertAfter={
                    <Box
                      _disabled={{ cursor: "not-allowed" }}
                      aria-label="Show options"
                      as={Trigger}
                      background="none"
                      border="none"
                      color="colorTextIcon"
                      cursor="pointer"
                      padding="space0"
                    >
                      <Icon decorative icon={IconChevronDown} />
                    </Box>
                  }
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
