import { Box, Input, Label, RequiredDot, Text } from "@insert-ui/react";
import { useId } from "react";

export default function AddACurrencySymbol() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Text as="p" marginBottom="space40">
        <RequiredDot decorative display="inline-flex" /> Required field
      </Text>
      <Label htmlFor={id} required>
        Payment amount
      </Label>
      <Input
        aria-describedby={id + "-help"}
        id={id}
        inputMode="decimal"
        insertBefore={
          <Text as="span" color="colorTextWeak" fontWeight="fontWeightSemibold">
            $
          </Text>
        }
        name="payment_amount"
        placeholder="124.45"
        required
        type="text"
      />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Enter a dollar amount in USD format.
      </Text>
    </Box>
  );
}
