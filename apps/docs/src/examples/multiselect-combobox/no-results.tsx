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
  "Alert",
  "Anchor",
  "Button",
  "Card",
  "Heading",
  "List",
  "Modal",
  "Paragraph",
  "Popover",
  "Tooltip",
];

export default function Example() {
  const help = useId();

  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Combobox
          allowsEmptyCollection
          aria-describedby={help}
          menuTrigger="focus"
          selectionMode="multiple"
        >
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
            <ComboboxListbox
              renderEmptyState={() => (
                <Box fontStyle="italic" padding="space40">
                  No results found
                </Box>
              )}
            >
              {items.map((item) => (
                <ComboboxListboxOption id={item} key={item} textValue={item}>
                  {item}
                </ComboboxListboxOption>
              ))}
            </ComboboxListbox>
          </ComboboxPopover>
          <HelpText id={help}>Try a name that is not in the list.</HelpText>
        </Combobox>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
