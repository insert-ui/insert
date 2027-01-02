import { Alert, Box, Card, Heading, Paragraph, Stack, Text } from "@insert-ui/react";

export default function Example() {
  return (
    <Stack gap="space40" orientation="vertical">
      <Text as="strong">Do reserve space above the section.</Text>
      <Card padding="space40">
        <Box marginBottom="space70">
          <Alert i18nErrorLabel="Error" variant="error">
            There was a problem below.
          </Alert>
        </Box>
        <Heading as="h4" variant="heading20">
          Section heading
        </Heading>
        <Paragraph>Please fill in the details below.</Paragraph>
      </Card>
      <Text as="strong">Don’t cover the billing heading.</Text>
      <Box padding="space40" paddingBottom="space160" position="relative">
        <Heading as="h4" variant="heading10">
          Billing information
        </Heading>
        <Box left="0" marginLeft="space90" position="absolute" top="0">
          <Alert i18nWarningLabel="Warning" variant="warning">
            Your credit card is about to expire.
          </Alert>
        </Box>
      </Box>
    </Stack>
  );
}
