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
import IconCalendar from "@tabler/icons-react/icons/IconCalendar";

const items = ["November 2020", "December 2020", "January 2021", "February 2021"];

export default function Example() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Combobox menuTrigger="focus">
          <Box as={Label} display="block" fontWeight="fontWeightMedium" marginBottom="space20">
            Select a month
          </Box>
          <ComboboxInput />
          <ComboboxPopover>
            <ComboboxListbox>
              {items.map((item) => (
                <ComboboxListboxOption id={item} key={item} textValue={item}>
                  <Box alignItems="center" as="span" display="flex" gap="space30">
                    <Icon decorative icon={IconCalendar} />
                    <Box as="span" color="colorTextWeak" fontStyle="italic">
                      ({item.slice(0, 3)})
                    </Box>
                    {item}
                  </Box>
                </ComboboxListboxOption>
              ))}
            </ComboboxListbox>
          </ComboboxPopover>
        </Combobox>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
