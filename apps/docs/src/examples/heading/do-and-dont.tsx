import { Box, Heading, Stack, Text } from "@insert-ui/react";

export default function HeadingCase() {
  return (
    <Stack gap="space60" orientation="vertical">
      <Box>
        <Text fontWeight="fontWeightSemibold">Do</Text>
        <Heading as="h2" variant="heading10">
          This is sentence case
        </Heading>
      </Box>
      <Box>
        <Text fontWeight="fontWeightSemibold">Don&apos;t</Text>
        <Heading as="h2" variant="heading10">
          This Is Title Case
        </Heading>
      </Box>
    </Stack>
  );
}
