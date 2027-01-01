import { Box, DisplayHeading, Stack, Text } from "@insert-ui/react";

export default function DisplayHeadingCase() {
  return (
    <Stack gap="space60" orientation="vertical">
      <Box>
        <Text fontWeight="fontWeightSemibold">Do</Text>
        <DisplayHeading as="h2" overflowWrap="anywhere" variant="displayHeading10">
          This is sentence case
        </DisplayHeading>
      </Box>
      <Box>
        <Text fontWeight="fontWeightSemibold">Don&apos;t</Text>
        <DisplayHeading as="h2" overflowWrap="anywhere" variant="displayHeading10">
          This Is Title Case
        </DisplayHeading>
      </Box>
    </Stack>
  );
}
