import { Form, FormControl, Label, Slider, Text } from "@insert-ui/react";
import { useId, useState } from "react";

const percent = new Intl.NumberFormat("en-US", { style: "percent" });

export default function CustomRange() {
  const id = useId();
  const [value, setValue] = useState(0.55);

  return (
    <Form>
      <FormControl>
        <Label htmlFor={id}>Partition size</Label>
        <Slider
          i18nMaxRangeLabel="Maximum value:"
          i18nMinRangeLabel="Minimum value:"
          id={id}
          maxValue={0.8}
          minValue={0.5}
          numberFormatter={percent}
          onChange={setValue}
          step={0.01}
          value={value}
        />
        <Text as="output" htmlFor={id}>
          {percent.format(value)}
        </Text>
      </FormControl>
    </Form>
  );
}
