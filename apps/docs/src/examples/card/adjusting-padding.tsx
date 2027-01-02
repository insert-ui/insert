import { Box, Button, Card, Heading, Paragraph, Separator } from "@insert-ui/react";

export default function AdjustingPadding() {
  return (
    <Box maxWidth="size40">
      <Card padding="space0">
        <Box display="flex" justifyContent="center" padding={["space50", "space160"]}>
          <Box
            alt=""
            as="img"
            minWidth="size0"
            objectFit="contain"
            src="/card/alertsandnotifications.svg"
          />
        </Box>
        <Separator orientation="horizontal" />
        <Box paddingX="space90" paddingY="space60">
          <Heading
            as="h4"
            fontWeight="fontWeightBold"
            letterSpacing="normal"
            lineHeight="lineHeight60"
            variant="heading40"
          >
            Alerts and notifications
          </Heading>
          <Paragraph>
            Inform, engage, and drive customers to take action. Deliver reliable multichannel
            notifications through Twilio.
          </Paragraph>
          <Button
            as="a"
            href="https://www.twilio.com/docs/messaging"
            i18nExternalLinkLabel="(opens an external page)"
            size="small"
            variant="secondary"
          >
            Try notifications
          </Button>
        </Box>
      </Card>
    </Box>
  );
}
