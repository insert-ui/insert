import { Box, Button, Stack, Text } from "@insert-ui/react";

export default function Resources() {
  return (
    <Stack gap="space60" orientation="vertical">
      <Box backgroundColor="colorBackground" padding="space50">
        <Text as="h3" fontWeight="fontWeightBold">
          What&apos;s new at Twilio
        </Text>
        <Text as="p" marginY="space40">
          Check the changelog for new releases.
        </Text>
        <Button
          as="a"
          href="https://www.twilio.com/en-us/changelog"
          i18nExternalLinkLabel="Opens in a new tab"
          variant="primary"
        >
          Changelog
        </Button>
      </Box>
      <Box backgroundColor="colorBackground" padding="space50">
        <Text as="h3" fontWeight="fontWeightBold">
          Twilio Docs
        </Text>
        <Text as="p" marginY="space40">
          Find API references, SDKs and quickstarts.
        </Text>
        <Button
          as="a"
          href="https://www.twilio.com/docs"
          i18nExternalLinkLabel="Opens in a new tab"
          variant="primary"
        >
          Read the docs
        </Button>
      </Box>
    </Stack>
  );
}
