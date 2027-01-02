import { Box, Form, FormControl, Label, Slider } from "@insert-ui/react";
import { useId } from "react";

const yen = new Intl.NumberFormat("ja-JP", { currency: "JPY", style: "currency" });

export default function Balance() {
  const id = useId();

  return (
    <Form>
      <FormControl>
        <Label htmlFor={id}>Current balance {yen.format(8673)}</Label>
        <Box
          aria-valuetext={yen.format(8673)}
          as="meter"
          id={id}
          max={10_000}
          min={0}
          value={8673}
        />
      </FormControl>
      <FormControl>
        <Label disabled htmlFor={id + "-balance"}>
          Current balance
        </Label>
        <Slider
          disabled
          i18nMaxRangeLabel="Maximum value:"
          i18nMinRangeLabel="Minimum value:"
          id={id + "-balance"}
          maxValue={10_000}
          numberFormatter={yen}
          value={8673}
        />
      </FormControl>
    </Form>
  );
}
