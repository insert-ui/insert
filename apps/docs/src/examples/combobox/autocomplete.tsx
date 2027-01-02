import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { useRef } from "react";
import {
  Box,
  Combobox,
  ComboboxInput,
  ComboboxListbox,
  ComboboxListboxOption,
  ComboboxPopover,
} from "@insert-ui/react";
import { Label } from "react-aria-components/Label";

const items = [
  "The Aces",
  "Brandi Carlile",
  "Claud",
  "Deb Never",
  "Hayley Kiyoko",
  "Janelle Monáe",
  "LP",
  "MUNA",
  "Sam Smith",
  "Years & Years",
];

export default function Example() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Combobox menuTrigger="focus">
          <Box as={Label} display="block" fontWeight="fontWeightMedium" marginBottom="space20">
            Select an artist
          </Box>
          <ComboboxInput />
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
