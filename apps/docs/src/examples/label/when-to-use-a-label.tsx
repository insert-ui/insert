import { Box, InputBox, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function CompareLabels() {
  const id = useId();

  return (
    <Box
      backgroundColor="colorBackgroundBody"
      display="grid"
      gap="space50"
      gridTemplateColumns="minmax(0, 1fr)"
      padding="space50"
    >
      <Box>
        <Text as="p">Do pair a label with its field.</Text>
        <Label htmlFor={id}>Name</Label>
        <input id={id} />
      </Box>
      <Box>
        <Text as="p">Don&apos;t use a label on its own.</Text>
        <Box inert>
          <Label htmlFor={undefined}>Tell us your life story</Label>
        </Box>
      </Box>
      <Box>
        <Text as="p">Do keep the label visible above the field.</Text>
        <Label htmlFor={id + "-name"}>Name</Label>
        <input id={id + "-name"} />
      </Box>
      <Box>
        <Text as="p">Don&apos;t use a prefix as the label.</Text>
        <Box inert>
          <InputBox
            insertBefore={
              <Text as="span" color="colorTextWeak" fontWeight="fontWeightSemibold">
                Name
              </Text>
            }
          >
            <Box as="input" background="none" border="none" minWidth="size0" />
          </InputBox>
        </Box>
      </Box>
    </Box>
  );
}
