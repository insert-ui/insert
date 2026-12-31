import { Box, Button, Stack, Text } from "@insert-ui/react";

export default function Resources() {
  return (
    <Stack gap="space60" orientation="vertical">
      <Box backgroundColor="colorBackground" padding="space50">
        <Text as="h4" fontWeight="fontWeightBold">
          What&apos;s new at Twilio
        </Text>
        <Text as="p" marginY="space40">
          See the latest product releases in the Twilio Changelog.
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
        <Text as="h4" fontWeight="fontWeightBold">
          Twilio Docs
        </Text>
        <Text as="p" marginY="space40">
          Explore the API reference and quickstarts. Find an SDK for your language or try a sample
          app for the web, iOS or Android.
        </Text>
        <Button
          as="a"
          href="https://www.twilio.com/docs"
          i18nExternalLinkLabel="Opens in a new tab"
          variant="secondary"
        >
          Explore the docs
        </Button>
      </Box>
    </Stack>
  );
}
