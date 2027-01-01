import { Form, FormControl, Label, Slider, Text } from "@insert-ui/react";
import { useId, useState } from "react";

export default function CustomStep() {
  const id = useId();
  const [value, setValue] = useState(25);

  return (
    <Form>
      <FormControl>
        <Label htmlFor={id}>Player count</Label>
        <Slider
          i18nMaxRangeLabel="Maximum value:"
          i18nMinRangeLabel="Minimum value:"
          id={id}
          onChange={setValue}
          step={25}
          value={value}
        />
        <Text as="output" htmlFor={id}>
          {value}
        </Text>
      </FormControl>
    </Form>
  );
}
