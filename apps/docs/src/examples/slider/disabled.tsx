import { Form, FormControl, Label, Slider } from "@insert-ui/react";
import { useId } from "react";

const percent = new Intl.NumberFormat("en-US", { style: "percent" });

export default function Disabled() {
  const id = useId();

  return (
    <Form>
      <FormControl>
        <Label disabled htmlFor={id}>
          Volume
        </Label>
        <Slider
          disabled
          i18nMaxRangeLabel="Maximum value:"
          i18nMinRangeLabel="Minimum value:"
          id={id}
          maxValue={1}
          numberFormatter={percent}
          step={0.01}
          value={0.5}
        />
      </FormControl>
    </Form>
  );
}
