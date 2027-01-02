import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { useRef } from "react";
import {
  Anchor,
  Box,
  Combobox,
  ComboboxInput,
  ComboboxListbox,
  ComboboxListboxOption,
  ComboboxPopover,
  Icon,
} from "@insert-ui/react";
import { Label } from "react-aria-components/Label";
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";

const items = ["(415) 555-CATS", "(415) 555-DOGS", "(415) 555-MICE"];

export default function Example() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Combobox menuTrigger="focus">
          <Box as={Label} display="block" fontWeight="fontWeightMedium" marginBottom="space20">
            Select a phone number
          </Box>
          <ComboboxInput
            insertAfter={
              <Anchor href="#usage-guidelines">
                <Icon decorative={false} icon={IconInfoCircle} title="Get more information" />
              </Anchor>
            }
            insertBefore={
              <Box as="span" fontWeight="fontWeightSemibold">
                +1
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
