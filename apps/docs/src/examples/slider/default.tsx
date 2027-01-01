import { Form, FormControl, Label, Slider, Text } from "@insert-ui/react";
import { useId, useState } from "react";

export default function Brightness() {
  const id = useId();
  const [value, setValue] = useState(75);

  return (
    <Form>
      <FormControl>
        <Label htmlFor={id}>Brightness</Label>
        <Slider
          i18nMaxRangeLabel="Maximum value:"
          i18nMinRangeLabel="Minimum value:"
          id={id}
          onChange={setValue}
          value={value}
        />
        <Text as="output" htmlFor={id}>
          {value}
        </Text>
      </FormControl>
    </Form>
  );
}
