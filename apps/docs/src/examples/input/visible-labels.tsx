import { Box, Input, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function VisibleLabels() {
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
      <Box inert>
        <Input
          insertBefore={
            <Text as="span" color="colorTextWeak" fontWeight="fontWeightSemibold">
              Name
            </Text>
          }
        />
      </Box>
    </Box>
  );
}
