import { Anchor, Box, DatePicker, Input, Label, Text, formatReturnDate } from "@insert-ui/react";
import { useId, useState } from "react";

export default function DateFormatting() {
  const [value, setValue] = useState("");
  const [dateFormat, setDateFormat] = useState("MM dd yy");
  const id = useId();
  const help = useId();
  const dateFormatOptions = ["MM dd yyyy", "MMMM do yyyy", "EEEEEE MMM do yy", "MM/dd/yyyy"];
  const formats = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Box marginBottom="space60">
        <Label htmlFor={formats}>Return date format</Label>
        <Input
          id={formats}
          list={formats + "-options"}
          onChange={(event) => setDateFormat(event.currentTarget.value)}
          value={dateFormat}
        />
        <datalist id={formats + "-options"}>
          {dateFormatOptions.map((option) => (
            <option key={option} value={option} />
          ))}
        </datalist>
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
      <Text as="p" color="colorTextWeak" id={help} marginTop="space20">
        Enter a date above.{" "}
        <Anchor
          href="https://www.sahistory.org.za/article/history-apartheid-south-africa"
          i18nExternalLinkLabel="(external link)"
          showExternal
        >
          Read more about Apartheid in South Africa
        </Anchor>
      </Text>
      <Box as="output" display="block" marginTop="space60">
        Return value when you change the date: {value}
      </Box>
    </Box>
  );
}
