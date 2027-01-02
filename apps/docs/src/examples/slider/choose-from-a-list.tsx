import { Box, Form, FormControl, Label, Slider } from "@insert-ui/react";
import { useId, useState } from "react";

export default function Choices() {
  const id = useId();
  const [amount, setAmount] = useState(50_000);

  return (
    <Form>
      <Box as="fieldset" minWidth="size0">
        <Label as="legend">Maximum messages per month</Label>
        <Box display="flex" flexWrap="wrap" gap="space30">
          {["10", "50", "100", "500", "500+"].map((limit) => (
            <Box as="label" key={limit}>
              <input
                defaultChecked={limit === "50"}
                name={id + "-messages"}
                type="radio"
                value={limit}
              />{" "}
              {limit}
            </Box>
          ))}
        </Box>
      </Box>
      <Box as="fieldset" minWidth="size0">
        <Label as="legend">Protection level</Label>
        {["Basic", "Standard", "Max"].map((level) => (
          <Box as="label" display="block" key={level}>
            <input
              defaultChecked={level === "Max"}
              name={id + "-protection"}
              type="radio"
              value={level}
            />{" "}
            {level} protection
          </Box>
        ))}
      </Box>
      <FormControl>
        <Label htmlFor={id}>Auto-reload amount (50,000+)</Label>
        <Slider
          i18nMaxRangeLabel="Maximum value:"
          i18nMinRangeLabel="Minimum value:"
          id={id}
          maxValue={50_000}
          onChange={setAmount}
          value={amount}
        />
      </FormControl>
    </Form>
  );
}
