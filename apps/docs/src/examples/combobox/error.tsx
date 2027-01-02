import { Button as Trigger } from "react-aria-components/Button";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import {
  Box,
  Combobox,
  ComboboxInput,
  ComboboxListbox,
  ComboboxListboxOption,
  ComboboxPopover,
  HelpText,
  Icon,
} from "@insert-ui/react";
import { Label } from "react-aria-components/Label";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import { useRef, useId } from "react";

const items = ["SMS", "Phone Numbers", "Video"];

export default function Example() {
  const help = useId();

  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Combobox aria-describedby={help} isInvalid menuTrigger="focus">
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
          <HelpText id={help} variant="error">
            Select a product to continue.
          </HelpText>
        </Combobox>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
