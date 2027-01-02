import { Form, FormControl, HelpText, Label, Slider, Text } from "@insert-ui/react";
import { useId, useState } from "react";

const percent = new Intl.NumberFormat("en-US", { style: "percent" });

export default function ControlledValue() {
  const id = useId();
  const [value, setValue] = useState(0.1);

  return (
    <Form>
      <FormControl>
        <Label htmlFor={id}>Opacity</Label>
        <Slider
          aria-describedby={id + "-help"}
          i18nMaxRangeLabel="Maximum value:"
          i18nMinRangeLabel="Minimum value:"
          id={id}
          maxValue={1}
          minValue={0}
          numberFormatter={percent}
          onChange={setValue}
          step={0.01}
          value={value}
        />
        <HelpText id={id + "-help"}>Increase opacity to make the image less transparent.</HelpText>
        <Text as="output" htmlFor={id}>
          {percent.format(value)}
        </Text>
      </FormControl>
    </Form>
  );
}
