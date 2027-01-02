import { Button as Trigger } from "react-aria-components/Button";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { useRef } from "react";
import {
  Box,
  Combobox,
  ComboboxInput,
  ComboboxListbox,
  ComboboxListboxOption,
  ComboboxPopover,
  Icon,
} from "@insert-ui/react";
import { Label } from "react-aria-components/Label";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";

const items = ["SMS", "Phone Numbers", "Video"];

export default function Example() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Combobox disabledKeys={["Phone Numbers", "Video"]} menuTrigger="focus">
          <Box as={Label} display="block" fontWeight="fontWeightMedium" marginBottom="space20">
            Select a product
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
      </UNSAFE_PortalProvider>
    </Box>
  );
}
