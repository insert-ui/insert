import { Box, Stack, Text, Truncate } from "@insert-ui/react";

const description = "Some very long text to truncate";

const error =
  "Your account balance is low and your credit card has expired. As a result we have suspended your account";

export default function Example() {
  return (
    <Stack gap="space40" orientation="vertical">
      <Text as="p" fontWeight="fontWeightBold">
        Do shorten a description.
      </Text>
      <Box maxWidth="size20" padding="space60">
        <Text as="p">
          <Truncate title={description}>{description}</Truncate>
        </Text>
      </Box>
      <Text as="p" fontWeight="fontWeightBold">
        Don’t shorten an error message.
      </Text>
      <Box backgroundColor="colorBackgroundErrorWeakest" padding="space60" role="alert">
        <Box maxWidth="size20">
          <Text as="span" color="colorTextErrorStronger">
            <Truncate title={error}>{error}</Truncate>
          </Text>
        </Box>
      </Box>
    </Stack>
  );
}
