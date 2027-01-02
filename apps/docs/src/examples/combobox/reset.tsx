import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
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
import IconX from "@tabler/icons-react/icons/IconX";
import IconSearch from "@tabler/icons-react/icons/IconSearch";
import { useRef, useState } from "react";
import type { Key } from "react-aria-components";

const items = [
  { code: "AD", label: "Andorra", phone: "376" },
  { code: "AE", label: "United Arab Emirates", phone: "971" },
  { code: "AF", label: "Afghanistan", phone: "93" },
  { code: "AG", label: "Antigua and Barbuda", phone: "1-268" },
  { code: "AI", label: "Anguilla", phone: "1-264" },
  { code: "AL", label: "Albania", phone: "355" },
  { code: "AM", label: "Armenia", phone: "374" },
  { code: "AO", label: "Angola", phone: "244" },
  { code: "AQ", label: "Antarctica", phone: "672" },
  { code: "AR", label: "Argentina", phone: "54" },
  { code: "AS", label: "American Samoa", phone: "1-684" },
  { code: "AT", label: "Austria", phone: "43" },
  { code: "BS", label: "Bahamas", phone: "1-242" },
  { code: "BH", label: "Bahrain", phone: "973" },
  { code: "BD", label: "Bangladesh", phone: "880" },
  { code: "BB", label: "Barbados", phone: "1-246" },
  { code: "BY", label: "Belarus", phone: "375" },
  { code: "BE", label: "Belgium", phone: "32" },
  { code: "BZ", label: "Belize", phone: "501" },
  { code: "BJ", label: "Benin", phone: "229" },
  { code: "BM", label: "Bermuda", phone: "1-441" },
  { code: "BT", label: "Bhutan", phone: "975" },
  { code: "BO", label: "Bolivia", phone: "591" },
  { code: "BW", label: "Botswana", phone: "267" },
  { code: "BR", label: "Brazil", phone: "55" },
  { code: "KH", label: "Cambodia", phone: "855" },
  { code: "CA", label: "Canada", phone: "1" },
];

function matchesCountry(label: string, input: string) {
  return label.toLowerCase().startsWith(input.toLowerCase());
}

export default function Example() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Key | null>(null);

  const container = useRef<HTMLDivElement>(null);

  const matches = items.flatMap(({ label }) => (matchesCountry(label, query) ? [label] : []));

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Combobox
          defaultFilter={matchesCountry}
          inputValue={query}
          menuTrigger="focus"
          onChange={(key) => {
            setSelected(key);
            setQuery(String(key ?? ""));
          }}
          onInputChange={setQuery}
          value={selected}
        >
          <Box as={Label} display="block" fontWeight="fontWeightMedium" marginBottom="space20">
            Choose a country
          </Box>
          <ComboboxInput />
          <ComboboxPopover>
            <ComboboxListbox>
              {items.map((item) => (
                <ComboboxListboxOption id={item.label} key={item.label} textValue={item.label}>
                  {item.code} | {item.label} | +{item.phone}
                </ComboboxListboxOption>
              ))}
            </ComboboxListbox>
          </ComboboxPopover>
        </Combobox>
        <Button
          onPress={() => {
            setSelected(null);
            setQuery("");
          }}
          variant="link"
        >
          <Icon decorative icon={query ? IconX : IconSearch} />
          Clear country
        </Button>
        <Box as="output">
          Input: {query}. Selection: {selected}. Matches: {matches.join(", ")}
        </Box>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
