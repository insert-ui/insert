import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Header } from "react-aria-components/Header";
import {
  Box,
  Combobox,
  ComboboxInput,
  ComboboxListbox,
  ComboboxListboxGroup,
  ComboboxListboxOption,
  ComboboxPopover,
  HelpText,
  Icon,
} from "@insert-ui/react";
import { Label } from "react-aria-components/Label";
import IconBox from "@tabler/icons-react/icons/IconBox";
import IconLayout from "@tabler/icons-react/icons/IconLayout";
import IconPaperclip from "@tabler/icons-react/icons/IconPaperclip";
import { useRef, useId, useState } from "react";

const categories = {
  Components: ["Alert", "Anchor", "Button", "Card", "Heading", "List", "Modal", "Paragraph"],
  Layout: ["Grid"],
  Other: ["Design Tokens"],
  Primitives: ["Box", "Text", "Non-modal dialog"],
};

export default function Example() {
  const [query, setQuery] = useState("");

  const groups = Object.entries(categories)
    .map(([name, values]) => ({
      id: name,
      items: values.filter((item) => item.toLowerCase().includes(query.toLowerCase())),
    }))
    .filter((group) => group.items.length > 0);

  const help = useId();

  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Combobox
          aria-describedby={help}
          inputValue={query}
          items={groups}
          menuTrigger="focus"
          onInputChange={setQuery}
        >
          <Box as={Label} display="block" fontWeight="fontWeightMedium" marginBottom="space20">
            Choose a component
          </Box>
          <ComboboxInput />
          <ComboboxPopover>
            <ComboboxListbox>
              {groups.map((group) => (
                <ComboboxListboxGroup id={group.id} key={group.id}>
                  <Box
                    alignItems="center"
                    as={Header}
                    display="flex"
                    fontWeight="fontWeightBold"
                    gap="space20"
                    paddingX="space40"
                  >
                    <Icon
                      decorative
                      icon={
                        group.id === "Primitives"
                          ? IconBox
                          : group.id === "Layout"
                            ? IconLayout
                            : IconPaperclip
                      }
                    />
                    {group.id}
                  </Box>
                  {group.items.map((item) => (
                    <ComboboxListboxOption id={item} key={item} textValue={item}>
                      {item}
                    </ComboboxListboxOption>
                  ))}
                </ComboboxListboxGroup>
              ))}
            </ComboboxListbox>
          </ComboboxPopover>
          <HelpText id={help}>Search by component name.</HelpText>
        </Combobox>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
