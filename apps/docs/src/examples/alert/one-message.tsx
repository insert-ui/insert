import { Alert, Box, Stack, Text } from "@insert-ui/react";

export default function Example() {
  return (
    <Stack gap="space40" orientation="vertical">
      <Text as="strong">Do combine related facts.</Text>
      <Alert i18nErrorLabel="Error" variant="error">
        Your account balance is low and your credit card has expired. As a result, we have suspended
        your account.
      </Alert>
      <Text as="strong">Don’t split one issue across three alerts.</Text>
      <Box>
        <Alert i18nErrorLabel="Error" variant="error">
          Your credit card has expired.
        </Alert>
        <Alert i18nWarningLabel="Warning" variant="warning">
          Your account balance is low.
        </Alert>
        <Alert i18nErrorLabel="Error" variant="error">
          Your account is suspended.
        </Alert>
      </Box>
    </Stack>
  );
}
