import { Box, Heading } from "@insert-ui/react";

export default function HeadingWithNoBottomMargin() {
  return (
    <Box
      as="article"
      backgroundColor="colorBackgroundWeakest"
      borderColor="colorBorderWeaker"
      borderRadius="borderRadius30"
      borderStyle="solid"
      borderWidth="borderWidth10"
      padding="space100"
    >
      <Heading as="h2" marginBottom="space0" variant="heading10">
        Heading with no margin
      </Heading>
    </Box>
  );
}
