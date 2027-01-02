import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import {
  Anchor,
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
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";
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
          aria-describedby={help}
          defaultValue={["Anchor", "Button"]}
          menuTrigger="focus"
          selectionMode="multiple"
        >
          <Box as={Label} display="block" fontWeight="fontWeightMedium" marginBottom="space20">
            Choose a component
          </Box>
          <ComboboxInput
            insertAfter={
              <Anchor href="#usage-guidelines">
                <Icon decorative={false} icon={IconInfoCircle} title="Get more information" />
              </Anchor>
            }
            insertBefore={
              <Box as="span" fontWeight="fontWeightSemibold">
                $10.99
              </Box>
            }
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
          <HelpText id={help}>Components are the building blocks of your product UI.</HelpText>
        </Combobox>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
