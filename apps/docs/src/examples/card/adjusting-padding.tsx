import { Box, Button, Card, Paragraph, Separator, Text } from "@insert-ui/react";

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
          <Text
            as="h4"
            fontSize="fontSize40"
            fontWeight="fontWeightBold"
            lineHeight="lineHeight60"
            marginBottom="space30"
          >
            Alerts and notifications
          </Text>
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
