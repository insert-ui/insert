import { Form, FormControl, Label, Slider, Text } from "@insert-ui/react";
import { useId, useState } from "react";

export default function HideRangeLabels() {
  const id = useId();
  const [value, setValue] = useState(32);

  return (
    <Form>
      <FormControl>
        <Label htmlFor={id}>Scale</Label>
        <Slider hideRangeLabels id={id} onChange={setValue} value={value} />
        <Text as="output" htmlFor={id}>
          {value}
        </Text>
      </FormControl>
    </Form>
  );
}
