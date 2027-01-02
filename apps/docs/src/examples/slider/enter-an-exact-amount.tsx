import { Box, Form, FormControl, InputBox, Label, Slider } from "@insert-ui/react";
import { useId, useState } from "react";

const yen = new Intl.NumberFormat("ja-JP", { currency: "JPY", style: "currency" });

export default function ExactAmount() {
  const id = useId();
  const [amount, setAmount] = useState(420);

  return (
    <Form onSubmit={(event) => event.preventDefault()}>
      <FormControl>
        <Label htmlFor={id}>Auto-reload amount (JPY)</Label>
        <InputBox insertBefore="¥" type="number">
          <Box
            as="input"
            backgroundColor="colorBackgroundBody"
            color="colorText"
            defaultValue={55}
            id={id}
            min={0}
            minWidth="size0"
            type="number"
          />
        </InputBox>
      </FormControl>
      <FormControl>
        <Label htmlFor={id + "-amount"}>Auto-reload amount</Label>
        <Slider
          i18nMaxRangeLabel="Maximum value:"
          i18nMinRangeLabel="Minimum value:"
          id={id + "-amount"}
          maxValue={10_000}
          numberFormatter={yen}
          onChange={setAmount}
          value={amount}
        />
        <Box as="output" htmlFor={id + "-amount"}>
          {yen.format(amount)}
        </Box>
      </FormControl>
    </Form>
  );
}
