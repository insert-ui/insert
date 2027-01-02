import { Box, Input, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function QuantitiesAndIdentifiers() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Text as="p" fontWeight="fontWeightBold">
        Do
      </Text>
      <Label htmlFor={id}>Reload amount</Label>
      <Input
        defaultValue="0"
        i18nStepDownLabel="Decrease reload amount"
        i18nStepUpLabel="Increase reload amount"
        id={id}
        max="1000"
        min="0"
        type="number"
      />
      <Text as="p" fontWeight="fontWeightBold" marginTop="space80">
        Don&apos;t
      </Text>
      <Label htmlFor={id + "-phone"}>Phone number</Label>
      <Input
        i18nStepDownLabel="Decrease phone number"
        i18nStepUpLabel="Increase phone number"
        id={id + "-phone"}
        type="number"
      />
    </Box>
  );
}
