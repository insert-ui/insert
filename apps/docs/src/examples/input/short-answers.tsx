import { Box, Input, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function ShortAnswers() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Text as="p" fontWeight="fontWeightBold">
        Do
      </Text>
      <Label htmlFor={id}>Name</Label>
      <Input id={id} />
      <Text as="p" fontWeight="fontWeightBold" marginTop="space80">
        Don&apos;t
      </Text>
      <Label htmlFor={id + "-long"}>Tell us your life story</Label>
      <Input id={id + "-long"} />
    </Box>
  );
}
