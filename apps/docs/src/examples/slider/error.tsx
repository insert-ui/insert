import { Form, FormControl, HelpText, Label, Slider, Text } from "@insert-ui/react";
import { useId, useState } from "react";

const percent = new Intl.NumberFormat("en-US", { style: "percent" });

export default function Error() {
  const id = useId();
  const [value, setValue] = useState(0.2);
  const hasError = value < 0.3;

  return (
    <Form backgroundColor="colorBackgroundBody" padding="space50">
      <FormControl>
        <Label htmlFor={id} i18nRequiredLabel="Required" required>
          Delivery alerts
        </Label>
        <Slider
          aria-describedby={id + "-help"}
          hasError={hasError}
          i18nMaxRangeLabel="Maximum value:"
          i18nMinRangeLabel="Minimum value:"
          id={id}
          maxValue={1}
          numberFormatter={percent}
          onChange={setValue}
          step={0.01}
          value={value}
        />
        <HelpText id={id + "-help"} variant={hasError ? "error" : "default"}>
          Set the delivery rate threshold to at least 30%.
        </HelpText>
        <Text as="output" htmlFor={id}>
          {percent.format(value)}
        </Text>
      </FormControl>
    </Form>
  );
}
