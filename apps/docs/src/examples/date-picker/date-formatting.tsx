import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Label as FieldLabel } from "react-aria-components/Label";
import {
  Anchor,
  Box,
  DatePicker,
  HelpText,
  Combobox,
  ComboboxInput,
  ComboboxPopover,
  ComboboxListbox,
  ComboboxListboxOption,
  Label,
  formatReturnDate,
} from "@insert-ui/react";
import { useId, useRef, useState, useSyncExternalStore } from "react";

const subscribeToNothing = () => () => {};

export default function DateFormatting() {
  const hydrated = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );

  const [value, setValue] = useState("");
  const [dateFormat, setDateFormat] = useState("MM dd yy");
  const id = useId();
  const help = useId();
  const dateFormatOptions = ["MM dd yyyy", "MMMM do yyyy", "EEEEEE MMM do yy", "MM/dd/yyyy"];

  const container = useRef<HTMLDivElement>(null);

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Box marginBottom="space60" ref={container}>
        <UNSAFE_PortalProvider getContainer={() => container.current}>
          <Combobox
            allowsCustomValue
            inputValue={dateFormat}
            isDisabled={!hydrated}
            onInputChange={setDateFormat}
          >
            <Box
              as={FieldLabel}
              display="block"
              fontWeight="fontWeightMedium"
              marginBottom="space20"
            >
              Return date format
            </Box>
            <ComboboxInput />
            <ComboboxPopover>
              <ComboboxListbox>
                {dateFormatOptions.map((option) => (
                  <ComboboxListboxOption id={option} key={option}>
                    {option}
                  </ComboboxListboxOption>
                ))}
              </ComboboxListbox>
            </ComboboxPopover>
          </Combobox>
        </UNSAFE_PortalProvider>
      </Box>
      <Label htmlFor={id}>On what day was Apartheid legislation repealed in South Africa?</Label>
      <DatePicker
        aria-describedby={help}
        id={id}
        onChange={(event) => {
          const date = event.currentTarget.value;

          try {
            setValue(date ? formatReturnDate(date, dateFormat) : "");
          } catch {
            setValue("Choose a valid format and change the date again.");
          }
        }}
      />
      <HelpText id={help}>
        Enter a date above.{" "}
        <Anchor
          href="https://www.sahistory.org.za/article/history-apartheid-south-africa"
          i18nExternalLinkLabel="(external link)"
          showExternal
        >
          Read more about Apartheid in South Africa
        </Anchor>
      </HelpText>
      <Box as="output" display="block" marginTop="space60">
        Return value when you change the date: {value}
      </Box>
    </Box>
  );
}
