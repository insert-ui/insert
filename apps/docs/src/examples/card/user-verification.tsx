import { Box, Button, Card, Heading, Paragraph, Stack } from "@insert-ui/react";

export default function UserVerification() {
  return (
    <Card>
      <Box alignItems="start" display="flex" flexWrap="wrap" gap="space90">
        <Box
          alt=""
          as="img"
          minWidth="size0"
          objectFit="contain"
          src="/card/marketing2.svg"
          width="size20"
        />
        <Box flex="1 1 15rem" minWidth="size0">
          <Heading
            as="h4"
            fontSize="fontSize50"
            fontWeight="fontWeightBold"
            letterSpacing="normal"
            marginBottom="space30"
            variant="heading30"
          >
            Multi-channel user verification
          </Heading>
          <Paragraph>
            Verify is a fully managed API for multichannel user verification. And it now includes
            guaranteed protection from SMS pumping fraud with Fraud Guard.
          </Paragraph>
          <Stack gap="space40" orientation="horizontal">
            <Button
              as="a"
              href="https://www.twilio.com/docs/verify/quickstarts"
              i18nExternalLinkLabel="(opens an external page)"
              variant="primary"
            >
              Start building
            </Button>
            <Button
              as="a"
              href="https://www.twilio.com/docs/verify"
              i18nExternalLinkLabel="(opens an external page)"
              variant="secondary"
            >
              Learn more
            </Button>
          </Stack>
        </Box>
      </Box>
    </Card>
  );
}
