import { Box, Input, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function EnterAQuantity() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Label htmlFor={id}>Reload amount</Label>
      <Input
        aria-describedby={id + "-help"}
        defaultValue="0"
        i18nStepDownLabel="Decrease reload amount"
        i18nStepUpLabel="Increase reload amount"
        id={id}
        max="1000"
        min="0"
        name="reload_amount"
        type="number"
      />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Maximum amount is $1,000.
      </Text>
    </Box>
  );
}
