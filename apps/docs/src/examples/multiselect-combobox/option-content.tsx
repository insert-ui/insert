import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import {
  Box,
  Combobox,
  ComboboxInput,
  ComboboxListbox,
  ComboboxListboxOption,
  ComboboxPopover,
  HelpText,
} from "@insert-ui/react";
import { Label } from "react-aria-components/Label";
import { useRef, useId } from "react";

const items = [
  { group: "Components", label: "Alert" },
  { group: "Components", label: "Anchor" },
  { group: "Components", label: "Button" },
  { group: "Components", label: "Card" },
  { group: "Components", label: "Heading" },
  { group: "Components", label: "List" },
  { group: "Components", label: "Modal" },
  { group: "Components", label: "Paragraph" },
  { group: "Primitives", label: "Box" },
  { group: "Primitives", label: "Text" },
  { group: "Primitives", label: "Non-modal dialog" },
  { group: "Layout", label: "Grid" },
  { group: "Other", label: "Design Tokens" },
];

export default function Example() {
  const help = useId();

  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Combobox aria-describedby={help} menuTrigger="focus" selectionMode="multiple">
          <Box as={Label} display="block" fontWeight="fontWeightMedium" marginBottom="space20">
            Choose a component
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
                <ComboboxListboxOption id={item.label} key={item.label} textValue={item.label}>
                  <Box display="flex" flexDirection="column">
                    {item.label}
                    <Box color="colorTextWeak">{item.group}</Box>
                  </Box>
                </ComboboxListboxOption>
              ))}
            </ComboboxListbox>
          </ComboboxPopover>
          <HelpText id={help}>Components are the building blocks of your product UI.</HelpText>
        </Combobox>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
